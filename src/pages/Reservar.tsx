import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AREAS, CONTACTO, getArea, isAreaSlug } from '../services/areas'
import { crearReserva, getCatalogo, getDisponibilidad, ReservaError, type Catalogo, type DiaHuecos } from '../services/bookings'
import { fmtFecha } from '../utils/dates'
import { EMPRESA, sePuedeReservar, SITE, whatsappLink } from '../config'
import { useWhatsApp } from '../hooks/useWhatsApp'
import type { AreaSlug, Modalidad, Paciente } from '../types'

const empty = { nombre: '', telefono: '', email: '', notas: '', edad: '', web: '', ok: false }
const PASOS = ['Qué necesitas', 'Cuándo', 'Tus datos']
const euros = (n: number) => `${Number(n).toLocaleString('es-ES')} €`
const parte = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(`${iso}T12:00:00`).toLocaleDateString('es-ES', o).replace('.', '')
const diaSiguiente = (iso: string) => {
  const n = new Date(`${iso}T12:00:00`); n.setDate(n.getDate() + 1)
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`
}

export default function Reservar() {
  const wa = useWhatsApp()
  const [sp] = useSearchParams()
  const q = sp.get('area')
  const [step, setStep] = useState(1)
  const [paciente, setPaciente] = useState<Paciente>('adulto')
  const [slug, setSlug] = useState<AreaSlug | undefined>(isAreaSlug(q) && sePuedeReservar(q) ? q : undefined)
  const [preferida, setPreferida] = useState<Modalidad>(sp.get('modalidad') === 'presencial' && SITE.presencialPermitida ? 'presencial' : 'online')
  const [servicioId, setServicioId] = useState<string>()
  const [fecha, setFecha] = useState<string>()
  const [hora, setHora] = useState<string>()
  const [d, setD] = useState(empty)
  const [catalogo, setCatalogo] = useState<Catalogo | null>(null)
  const [estado, setEstado] = useState<'cargando' | 'ok' | 'cerrado'>('cargando')
  const [dias, setDias] = useState<DiaHuecos[]>([])
  const [siguiente, setSiguiente] = useState<string>()
  const [cargandoDias, setCargandoDias] = useState(false)
  const [err, setErr] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const titulo = useRef<HTMLHeadingElement>(null)
  const tarjeta = useRef<HTMLDivElement>(null)
  const peticion = useRef(0)
  const area = getArea(slug)
  const soloCentro = !!slug && SITE.soloPresencial.includes(slug)
  const modalidad: Modalidad = !SITE.presencialPermitida ? 'online' : soloCentro ? 'presencial' : preferida

  // Servicios reservables y fecha de inicio: los decide Órbita.
  useEffect(() => {
    let alive = true
    getCatalogo()
      .then((c) => { if (!alive) return; setCatalogo(c); setEstado(c.enabled && c.services.length ? 'ok' : 'cerrado') })
      .catch(() => alive && setEstado('cerrado'))
    return () => { alive = false }
  }, [])

  const servicios = useMemo(
    () => (catalogo?.services ?? []).filter((v) => v.area === slug
      && !(paciente === 'nino' && /pareja/i.test(v.name))
      // Las valoraciones de nutrición con mediciones corporales solo se hacen en el centro.
      && !(modalidad === 'online' && v.area === 'nutricion' && /^valoraci[oó]n/i.test(v.name))),
    [catalogo, slug, paciente, modalidad],
  )
  const servicio = servicios.find((v) => v.id === servicioId)

  async function cargarDias(id: string, desde?: string) {
    const n = ++peticion.current
    setCargandoDias(true)
    try {
      const r = await getDisponibilidad(id, desde, modalidad)
      if (n !== peticion.current) return
      if (!r.enabled) { setEstado('cerrado'); return }
      const minimo = modalidad === 'presencial' ? SITE.presencialDesde : SITE.onlineDesde
      const libres = r.days.filter((x) => x.date >= minimo && x.slots.some((h) => h.free))
      setDias((prev) => (desde ? [...prev, ...libres.filter((x) => !prev.some((p) => p.date === x.date))] : libres))
      // El primer día con huecos sale ya elegido: las horas se ven sin tocar nada.
      if (!desde) setFecha(libres[0]?.date)
      setSiguiente(r.more ? diaSiguiente(r.to) : undefined)
      setErr('')
    } catch (e) {
      if (n === peticion.current) setErr(e instanceof Error ? e.message : 'No hemos podido consultar los huecos.')
    } finally { if (n === peticion.current) setCargandoDias(false) }
  }

  function irA(n: number) {
    setErr(''); setStep(n)
    requestAnimationFrame(() => {
      titulo.current?.focus({ preventScroll: true })
      if (tarjeta.current && tarjeta.current.getBoundingClientRect().top < 90) window.scrollTo(0, tarjeta.current.getBoundingClientRect().top + window.scrollY - 90)
    })
  }
  function limpiar() { peticion.current++; setCargandoDias(false); setServicioId(undefined); setDias([]); setFecha(undefined); setHora(undefined); setSiguiente(undefined) }
  function elegirServicio(id: string) {
    if (id !== servicioId || !dias.length) { limpiar(); setServicioId(id); void cargarDias(id) }
    irA(2)
  }

  const horas = dias.find((x) => x.date === fecha)?.slots.filter((h) => h.free) ?? []
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setD({ ...d, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value })

  async function enviar() {
    if (!slug || !servicioId || !fecha || !hora) return
    if (d.nombre.trim().length < 3) return setErr('Escribe tu nombre y apellidos.')
    if (d.telefono.replace(/\D/g, '').length < 9) return setErr('Revisa el teléfono: faltan dígitos.')
    if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) return setErr('Revisa el correo electrónico.')
    if (paciente === 'nino' && (!/^\d{1,2}$/.test(d.edad.trim()) || Number(d.edad) > 17)) return setErr('Indica la edad del menor, entre 0 y 17 años.')
    if (!d.ok) return setErr('Marca la casilla de privacidad para continuar.')
    setErr(''); setSending(true)
    try {
      await crearReserva({ area: slug, paciente, modalidad, servicio: servicioId, fecha, hora, nombre: d.nombre.trim(), telefono: d.telefono.trim(), email: d.email.trim(),
        notas: d.notas.trim() || undefined, edad: paciente === 'nino' ? Number(d.edad) : undefined, web: d.web })
      setDone(true); window.scrollTo(0, 0)
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Error inesperado. Inténtalo de nuevo.'
      const code = e instanceof ReservaError ? e.code : undefined
      setErr(msg)
      // Hueco ocupado o fuera de fechas: volvemos a pedir los huecos y a elegir.
      if (code === 'ocupado' || code === 'fecha') { setHora(undefined); setStep(2); void cargarDias(servicioId).then(() => setErr(msg)) }
      if (code === 'cerrado') setEstado('cerrado')
    } finally { setSending(false) }
  }

  const chip = (key: string, on: boolean, onClick: () => void, children: React.ReactNode, extra = '') => (
    <button key={key} type="button" aria-pressed={on} onClick={onClick} className={`chip ${on ? (area?.bg ?? 'bg-amarillo') : ''} ${extra}`}>{children}</button>
  )
  const cuando = fecha && hora ? `${fmtFecha(fecha)}, ${hora}` : undefined
  const donde = modalidad === 'online' ? 'Online' : 'En el centro'

  if (!SITE.reservasAbiertas || estado === 'cerrado') return (
    <div className="wrap mt-14">
      <div className="mx-auto max-w-[720px] forma-a bg-amarillo/40 p-8 text-center">
        <span className="lab">{SITE.apertura ? `Abrimos en ${SITE.apertura}` : 'Pedir cita'}</span>
        <h1 className="my-3 text-[clamp(2rem,5vw,3rem)]">Pide cita por teléfono o WhatsApp</h1>
        <p className="mx-auto text-soft">{SITE.apertura ? `El centro abre en ${SITE.apertura}. ` : ''}De momento no recogemos citas en la web. Para pedir información o resolver cualquier duda, llámanos o escríbenos por WhatsApp.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={`tel:+34${CONTACTO.telefono.replace(/\s/g, '')}`} className="btn">Llamar al {CONTACTO.telefono}</a>
          <a href={wa} target="_blank" rel="noreferrer" className="btn btn-alt">WhatsApp</a>
        </div>
        <p className="mb-0 mt-6 text-[.85rem] text-soft">{CONTACTO.direccion.split('\n')[0]} · Atención {CONTACTO.horario}</p>
        <Link to="/" className="mt-6 inline-block underline">Volver al inicio</Link>
      </div>
    </div>
  )

  if (done) return (
    <div className="wrap mt-10"><div className={`mx-auto max-w-[640px] forma-a p-7 sm:p-9 ${area?.soft}`}>
      <h1 className="mb-3 text-[clamp(1.9rem,5vw,2.6rem)]">Gracias, {d.nombre.trim().split(' ')[0]}. Ya tenemos tu solicitud.</h1>
      <p className="mb-1 font-serif text-[1.35rem]">{cuando}</p>
      <p>{area?.nombre} · {servicio?.name} · {donde}</p>
      <h2 className="!mb-1 mt-6 !text-[1.3rem]">Qué pasa ahora</h2>
      <ol className="mb-6 ml-5 list-decimal space-y-1.5">
        <li>Te confirmamos la cita por teléfono o correo en un máximo de 48 horas laborables.</li>
        <li>{modalidad === 'online' ? 'Con la confirmación recibes el enlace para la videollamada.' : `Te esperamos en ${CONTACTO.direccion.split('\n')[0]}, La Puebla de Alfindén.`}</li>
      </ol>
      <p className="text-[.95rem]">¿Necesitas cambiar algo? Llámanos o escríbenos al {CONTACTO.telefono}.</p>
      <Link to="/" className="btn mt-1">Volver al inicio</Link>
    </div></div>
  )

  return (
    <div className="wrap mt-10">
      <div className="mx-auto max-w-[640px]">
        <h1 className="mb-5 text-[clamp(2.1rem,5vw,3rem)]">Reserva tu cita</h1>
        <div ref={tarjeta} className="tile !rounded-[32px] !p-5 sm:!p-8">
          <ol className="m-0 mb-6 grid list-none grid-cols-3 gap-2 p-0" aria-label="Pasos de la reserva">{PASOS.map((p, i) => (
            <li key={p} aria-current={step === i + 1 ? 'step' : undefined} className={`border-t-[5px] pt-1.5 text-[.85rem] leading-tight ${i < step ? 'border-verde' : 'border-line'} ${step === i + 1 ? 'font-medium' : 'text-soft'}`}>{p}</li>))}
          </ol>

          {/* Lo ya elegido viaja de pantalla en pantalla y se puede cambiar. */}
          {step > 1 && servicio && <div className={`mb-6 rounded-2xl px-4 py-2 ${area?.soft}`}>
            <div className="flex items-center justify-between gap-3"><span><strong className="font-medium">{area?.nombre}</strong> · {donde}<br /><span className="text-[.9rem]">{servicio.name}, {servicio.duration} min, {euros(servicio.price)}</span></span>
              <button type="button" className="min-h-[44px] shrink-0 underline" onClick={() => irA(1)} aria-label="Cambiar la sesión">Cambiar</button></div>
            {step === 3 && <div className="mt-1 flex items-center justify-between gap-3 border-t border-ink/20 pt-1"><strong className="font-medium">{cuando}</strong>
              <button type="button" className="min-h-[44px] shrink-0 underline" onClick={() => irA(2)} aria-label="Cambiar el día y la hora">Cambiar</button></div>}
          </div>}

          {step === 1 && <>
            <h2 ref={titulo} tabIndex={-1} className="!text-[1.35rem] !outline-none">¿Para quién es la cita?</h2>
            <div className="grid grid-cols-2 gap-2.5">
              {chip('adulto', paciente === 'adulto', () => { if (paciente !== 'adulto') { setPaciente('adulto'); limpiar() } }, <>Adulto<small className="block">18 años o más</small></>)}
              {chip('nino', paciente === 'nino', () => { if (paciente !== 'nino') { setPaciente('nino'); limpiar() } }, <>Menor<small className="block">Hasta 17 años</small></>)}
            </div>

            <h2 className="mt-6 !text-[1.35rem]">¿Qué especialidad?</h2>
            <div className="grid grid-cols-2 gap-2.5">{[...AREAS].sort((a, b) => Number(sePuedeReservar(b.slug)) - Number(sePuedeReservar(a.slug))).map((a) => sePuedeReservar(a.slug)
              ? <button key={a.slug} type="button" aria-pressed={slug === a.slug} onClick={() => { if (slug !== a.slug) { setSlug(a.slug); limpiar() } }} className={`chip ${slug === a.slug ? a.bg : ''}`}>{a.nombre}</button>
              : <a key={a.slug} href={whatsappLink(a.nombre.toUpperCase())} target="_blank" rel="noreferrer" className="chip border-dashed !bg-transparent no-underline">{a.nombre}<small className="block text-soft">Muy pronto. <span className="underline">Avísame</span></small></a>)}
            </div>

            {slug && SITE.presencialPermitida && <>
              <h2 className="mt-6 !text-[1.35rem]">¿Cómo la prefieres?</h2>
              {soloCentro ? <p className="mb-0">{area?.nombre} se atiende en el centro, en La Puebla de Alfindén.</p>
                : <div className="grid grid-cols-2 gap-2.5">
                  {chip('presencial', modalidad === 'presencial', () => { setPreferida('presencial'); limpiar() }, 'En el centro')}
                  {chip('online', modalidad === 'online', () => { setPreferida('online'); limpiar() }, 'Online')}
                </div>}
            </>}

            {slug && <>
              <h2 className="mt-6 !text-[1.35rem]">¿Qué sesión?</h2>
              {!SITE.presencialPermitida && <p className="mb-3 text-[.95rem] text-soft">De momento todas las citas son online, por videollamada.</p>}
              {estado === 'cargando' ? <p className="text-soft">Cargando…</p> : servicios.length === 0
                ? <p>Esta especialidad todavía no tiene sesiones para reservar en la web. Llámanos al {CONTACTO.telefono}.</p>
                : <div className="grid gap-2.5">{servicios.map((v) => chip(v.id, servicioId === v.id, () => elegirServicio(v.id),
                    <span className="flex items-center justify-between gap-3"><span>{v.name}<small className="block">{v.duration} min</small></span><span className="shrink-0 font-medium">{euros(v.price)}</span></span>))}</div>}
            </>}
          </>}

          {step === 2 && <>
            <h2 ref={titulo} tabIndex={-1} className="!text-[1.35rem] !outline-none">Elige el día y la hora</h2>
            {cargandoDias && dias.length === 0 && <p className="text-soft">Buscando huecos libres…</p>}
            {!cargandoDias && dias.length === 0 && !err && <p>No quedan huecos libres en estas fechas. Llámanos al {CONTACTO.telefono} y lo buscamos contigo.</p>}
            {dias.length > 0 && <div className="relative -mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-3 pt-1">
              {dias.map((x) => chip(x.date, fecha === x.date, () => { setFecha(x.date); setHora(undefined) },
                <><span className="sr-only">{fmtFecha(x.date)}</span><span aria-hidden="true"><small className="block capitalize">{parte(x.date, { weekday: 'short' })}</small><span className="block text-[1.4rem] font-medium leading-tight">{parte(x.date, { day: 'numeric' })}</span><small className="block">{parte(x.date, { month: 'short' })}</small></span></>,
                'w-[68px] shrink-0 snap-start !px-1 !py-2 !text-center'))}
              {siguiente && <button type="button" className="chip shrink-0 snap-start underline" disabled={cargandoDias} onClick={() => servicioId && void cargarDias(servicioId, siguiente)}>{cargandoDias ? 'Cargando…' : 'Más días'}</button>}
            </div>}
            {fecha && <p className="mb-0 mt-3 font-serif text-[1.2rem]">{fmtFecha(fecha)}</p>}
            {([['Mañana', horas.filter((h) => h.time < '14:00')], ['Tarde', horas.filter((h) => h.time >= '14:00')]] as const).map(([t, hs]) => hs.length > 0 && <div key={t}>
              <h3 className="mb-2 mt-3 !font-sans !text-[.95rem] text-soft">{t}</h3>
              <div className="grid grid-cols-4 gap-2">{hs.map((h) => chip(h.time, hora === h.time, () => { setHora(h.time); irA(3) }, h.time, '!px-1 !text-center'))}</div></div>)}
            {err && <p role="alert" className="mb-0 mt-4 text-[#A5502F] dark:text-[#F2B39C]">{err}</p>}
          </>}

          {step === 3 && <form onSubmit={(e) => { e.preventDefault(); void enviar() }} noValidate>
            <h2 ref={titulo} tabIndex={-1} className="!text-[1.35rem] !outline-none">{paciente === 'nino' ? 'Datos del adulto que acompaña' : 'Tus datos para confirmarte la cita'}</h2>
            {([['nombre', 'Nombre y apellidos', 'text', 'name'], ['telefono', 'Teléfono', 'tel', 'tel'], ['email', 'Correo electrónico', 'email', 'email']] as const).map(([k, l, t, ac]) => (
              <div key={k}><label htmlFor={k} className="mb-1 mt-3.5 block text-[.95rem] font-medium">{l}</label><input id={k} type={t} autoComplete={ac} className="field" value={d[k]} onChange={set(k)} /></div>))}
            {paciente === 'nino' && <><label htmlFor="edad" className="mb-1 mt-3.5 block text-[.95rem] font-medium">Edad del menor</label><input id="edad" type="text" inputMode="numeric" maxLength={2} className="field !w-24" value={d.edad} onChange={set('edad')} /></>}
            <details className="mt-4"><summary className="cursor-pointer py-2 underline">Añadir un comentario (opcional)</summary>
              <label htmlFor="notas" className="mb-1 block text-[.88rem] text-soft">No incluyas detalles de salud que no sean necesarios.</label>
              <textarea id="notas" rows={3} maxLength={500} className="field" value={d.notas} onChange={set('notas')} /></details>
            <input name="web" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" value={d.web} onChange={set('web')} />
            <label className="mt-3 flex items-start gap-3 py-1 text-[.95rem]"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0" checked={d.ok} onChange={set('ok')} /><span>He leído la <Link to="/privacidad" target="_blank" className="underline">política de privacidad</Link> y acepto el tratamiento de mis datos para gestionar la cita.</span></label>
            <p className="mb-0 mt-2 text-[.82rem] leading-snug text-soft">Responsable: {EMPRESA.razonSocial}. Finalidad: gestionar tu cita. Base legal: tu consentimiento y tu solicitud. No cedemos tus datos salvo obligación legal. Puedes ejercer tus derechos en {EMPRESA.email}.</p>
            {err && <p role="alert" className="mb-0 mt-4 text-[#A5502F] dark:text-[#F2B39C]">{err}</p>}
            <button className="btn mt-5 w-full" disabled={sending}>{sending ? 'Enviando…' : 'Pedir esta cita'}</button>
            <p className="mx-auto mb-0 mt-2 text-center text-[.88rem] text-soft">Te la confirmamos en un máximo de 48 horas laborables.</p></form>}
        </div>
        <p className="mx-auto mt-4 text-center text-[.95rem] text-soft">¿Prefieres hablar con nosotros? {CONTACTO.telefono}</p>
      </div>
    </div>
  )
}
