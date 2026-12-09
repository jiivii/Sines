import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Logo from '../components/Logo'
import { AREAS, CONTACTO, zonaTexto } from '../services/areas'
import { EMPRESA, REDES, SITE } from '../config'
import { useWhatsApp } from '../hooks/useWhatsApp'
import { aplicarSeo } from '../seo'
import { getArticulo } from '../content/articulos'
import { getProblema } from '../content/problemas'

/** Cada especialidad del menú lleva su color de fondo (pastilla). */
const pill: Record<string, string> = { psicologia: 'bg-amarillo/40', logopedia: 'bg-azul/40', fisioterapia: 'bg-verde/40', nutricion: 'bg-naranja/40' }

/**
 * Franja del aviso de apertura: tono muy claro del color de cada página
 * (35 % del color de marca sobre el crema de fondo; sólido para que se lea igual en modo oscuro).
 */
const CLARO = { amarillo: 'bg-[#EDDFC1]', azul: 'bg-[#D8DEDF]', verde: 'bg-[#D3D9CD]', naranja: 'bg-[#EFD7CE]', ocre: 'bg-[#EEE1CA]' }
const FRANJA: Record<string, string> = {
  psicologia: CLARO.amarillo, logopedia: CLARO.azul, fisioterapia: CLARO.verde, nutricion: CLARO.naranja,
  online: CLARO.azul, 'trabaja-con-nosotros': CLARO.azul, programas: CLARO.naranja, tarifas: CLARO.ocre,
}

const EXTRAS = [
  { to: '/online', label: 'Atención online' },
  { to: '/programas', label: 'Colegios y empresas' },
  { to: '/tarifas', label: 'Tarifas' },
  { to: '/blog', label: 'Blog' },
]

/** Enlaces sueltos de la cabecera (el resto va dentro de «Especialidades»). */
const MENU = [
  { to: '/quienes-somos', label: 'Quiénes somos' },
  { to: '/tarifas', label: 'Tarifas' },
  { to: '/blog', label: 'Blog' },
]

export default function MainLayout() {
  const wa = useWhatsApp()
  const { pathname, hash } = useLocation()
  const especialidades = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    if (especialidades.current) especialidades.current.open = false
    const destino = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (destino) destino.scrollIntoView()
    else window.scrollTo(0, 0)
    aplicarSeo(pathname)
  }, [pathname, hash])
  const [, seccion, sub] = pathname.split('/')
  const franja = FRANJA[seccion === 'blog' ? getArticulo(sub)?.area ?? '' : getProblema(seccion)?.area ?? seccion] ?? CLARO.ocre
  return (
    <>
      <header className="z-20 border-b border-line bg-bg md:sticky md:top-0">
        <div className="wrap flex flex-wrap items-center gap-x-4 gap-y-2 py-2.5">
          <Link to="/" className="order-1 flex items-center gap-3" aria-label="Sinestesya, inicio">
            <span className="w-[64px] rounded-[14px] dark:bg-lino dark:px-1.5 dark:py-1 sm:w-[78px]"><Logo /></span>
            <span className="hidden flex-col border-l border-line pl-3 leading-tight sm:flex">
              <span className="font-serif text-lg text-ink">Salud integral</span>
              <span className="lab mt-1 text-[.7rem] tracking-[.12em] text-soft">Centro multidisciplinar</span>
            </span>
          </Link>
          {SITE.reservasAbiertas ? (
            <Link to="/reservar" className="btn order-2 ml-auto !px-5 !py-2 lg:order-3 lg:ml-0">Reservar</Link>
          ) : (
            <a href={wa} target="_blank" rel="noreferrer" className="btn order-2 ml-auto !px-5 !py-2 lg:order-3 lg:ml-0">Pedir cita</a>
          )}
          {/* Los enlaces están en el HTML aunque el desplegable esté cerrado: Google los rastrea igual. */}
          <nav aria-label="Principal" className="order-3 -mx-2.5 flex w-[calc(100%+1.25rem)] flex-wrap items-center gap-0.5 text-[.92rem] sm:mx-0 sm:w-full sm:gap-1 sm:text-[.95rem] lg:order-2 lg:ml-auto lg:w-auto">
            <details ref={especialidades} className="group relative">
              <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-full px-2.5 py-2 hover:bg-panel sm:px-3.5 [&::-webkit-details-marker]:hidden">
                Especialidades
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" className="transition-transform group-open:rotate-180"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
              </summary>
              <div className="absolute left-0 top-full z-30 mt-2 w-64 rounded-[24px] border border-line bg-bg p-3 shadow-[0_12px_32px_rgba(47,58,51,.12)]">
                <ul className="m-0 list-none space-y-1 p-0">
                  {AREAS.map((a) => (
                    <li key={a.slug}>
                      <NavLink to={`/${a.slug}`} className={`${pill[a.slug]} block rounded-full px-4 py-2 no-underline hover:shadow-[inset_0_0_0_1.5px_currentColor]`}>{a.nombre}</NavLink>
                    </li>
                  ))}
                </ul>
                <ul className="m-0 mt-2 list-none space-y-0.5 border-t border-line p-0 pt-2">
                  {EXTRAS.slice(0, 2).map((e) => (
                    <li key={e.to}><NavLink to={e.to} className="block rounded-full px-4 py-1.5 no-underline hover:bg-panel">{e.label}</NavLink></li>
                  ))}
                </ul>
              </div>
            </details>
            {MENU.map((m) => (
              <NavLink key={m.to} to={m.to}
                className={({ isActive }) => `whitespace-nowrap rounded-full px-2.5 py-2 font-normal no-underline hover:bg-panel sm:px-3.5 ${isActive ? 'shadow-[inset_0_0_0_1.5px_currentColor]' : ''}`}>
                {m.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {(SITE.apertura || !SITE.reservasAbiertas) && (
        <div role="status" className={`${franja} border-b border-tinta/10 text-tinta`}>
          <p className="wrap mb-0 py-2 text-center text-[.82rem] leading-snug text-tinta">
            {SITE.apertura
              ? <><strong className="font-medium">Abrimos en {SITE.apertura}.</strong> {SITE.reservasAbiertas ? <>Ya puedes <Link to="/reservar" className="font-medium text-tinta underline">reservar tu cita</Link> o escribirnos por WhatsApp al{' '}</> : <>Mientras tanto, para resolver dudas o pedir información, llámanos o escríbenos por WhatsApp al{' '}</>}</>
              : <>Para pedir cita, llámanos o escríbenos por WhatsApp al{' '}</>}
            <a href={`tel:+34${CONTACTO.telefono.replace(/\s/g, '')}`} className="whitespace-nowrap font-medium text-tinta underline">{CONTACTO.telefono}</a>.
          </p>
        </div>
      )}

      <main><Outlet /></main>

      <footer className="relative mt-24 bg-[#F3EADF] pb-24 pt-14 text-soft dark:bg-panel md:pb-8">
        <div className="absolute inset-x-0 top-0 flex h-2.5"><span className="flex-1 bg-amarillo" /><span className="flex-1 bg-azul" /><span className="flex-1 bg-verde" /><span className="flex-1 bg-naranja" /></div>
        <div className="wrap grid gap-8 text-[.92rem] md:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="block w-[96px] rounded-[14px] dark:bg-lino dark:p-1.5"><Logo /></span>
            <p className="lab mt-4 text-ink">Sinestesya · Salud integral</p>
            <p className="mt-2 font-serif text-2xl italic text-ink">Cuidado integral, en cada etapa de la vida.</p>
            <p className="text-[.85rem]">Centro sanitario en La Puebla de Alfindén para {zonaTexto()} y el este de Zaragoza.</p>
            <a href={wa} target="_blank" rel="noreferrer" className="mt-3 inline-block text-soft underline">Escríbenos por WhatsApp</a>
          </div>
          <div>
            <p className="lab mb-2 text-ink">Disciplinas</p>
            <ul className="m-0 list-none space-y-1 p-0">
              {AREAS.map((a) => (
                <li key={a.slug}><Link to={`/${a.slug}`} className="no-underline hover:text-ink">{a.nombre}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="lab mb-2 text-ink">El centro</p>
            <ul className="m-0 list-none space-y-1 p-0">
              <li><Link to="/quienes-somos" className="no-underline hover:text-ink">Quiénes somos</Link></li>
              {EXTRAS.map((e) => (
                <li key={e.to}><Link to={e.to} className="no-underline hover:text-ink">{e.label}</Link></li>
              ))}
              <li><Link to="/trabaja-con-nosotros" className="no-underline hover:text-ink">Trabaja con nosotros</Link></li>
            </ul>
          </div>
          <div>
            <p className="lab mb-2 text-ink">Contacto</p>
            <p className="mb-1"><a href={`tel:+34${CONTACTO.telefono.replace(/\s/g, '')}`} className="no-underline hover:text-ink">{CONTACTO.telefono}</a></p>
            <p className="mb-1"><a href={`mailto:${CONTACTO.email}`} className="no-underline hover:text-ink">{CONTACTO.email}</a></p>
            <p className="mb-1 whitespace-pre-line">{CONTACTO.direccion}</p>
            <p className="mb-1"><a href={CONTACTO.mapa} target="_blank" rel="noreferrer" className="underline hover:text-ink">Cómo llegar</a></p>
            <p className="mb-1 first-letter:uppercase">{CONTACTO.horario}</p>
            <p className="mb-0">{CONTACTO.web}</p>
            <ul aria-label="Redes sociales" className="m-0 mt-3 flex list-none gap-4 p-0">
              {REDES.map((r) => (
                <li key={r.nombre}><a href={r.url} target="_blank" rel="noreferrer" className="underline hover:text-ink">{r.nombre}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wrap mt-8 flex flex-col gap-3 border-t border-line pt-4 text-[.78rem] text-soft md:flex-row md:items-start md:justify-between">
          <p className="mb-0">
            {[EMPRESA.razonSocial, EMPRESA.cif && `CIF ${EMPRESA.cif}`, EMPRESA.domicilioSocial, 'Centro multidisciplinar sanitario'].filter(Boolean).join(' · ')}
          </p>
          <nav aria-label="Información legal" className="flex flex-wrap gap-x-4 gap-y-1">
            <Link to="/aviso-legal" className="text-soft hover:text-ink">Aviso legal</Link>
            <Link to="/privacidad" className="text-soft hover:text-ink">Privacidad</Link>
            <Link to="/cookies" className="text-soft hover:text-ink">Cookies</Link>
          </nav>
        </div>
      </footer>

      {/* Barra fija de contacto en móvil */}
      <nav aria-label="Contacto rápido" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg px-3 pt-2 md:hidden" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + .5rem)' }}>
        <div className="mx-auto grid max-w-[480px] grid-cols-2 gap-2">
          <a href={`tel:+34${CONTACTO.telefono.replace(/\s/g, '')}`} className="btn btn-alt !px-3 !py-2.5 text-center">Llamar</a>
          <a href={wa} target="_blank" rel="noreferrer" className="btn !px-3 !py-2.5 text-center">WhatsApp</a>
        </div>
      </nav>
    </>
  )
}
