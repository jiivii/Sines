import { Link, useParams } from 'react-router-dom'
import AreaCard from '../components/AreaCard'
import GraficoArea from '../components/GraficoArea'
import { AREAS, CONTACTO, ZONA, getArea, PASTEL, TINTA } from '../services/areas'
import { sePuedeReservar, SITE, whatsappLink } from '../config'
import { useWhatsApp } from '../hooks/useWhatsApp'
import { getTarifas } from '../services/tarifas'
import FaqList from '../components/Faq'
import { faqServicio } from '../services/faq'
import { ARTICULOS } from '../content/articulos'
import { PROBLEMAS } from '../content/problemas'
import { CONEXIONES } from '../content/conexiones'
import NotFound from './NotFound'

export default function Servicio() {
  const wa = useWhatsApp()
  const area = getArea(useParams().slug)
  if (!area) return <NotFound />
  const tarifas = getTarifas(area.slug)
  const sinCita = !sePuedeReservar(area.slug)
  const primera = tarifas?.tarifas[0]

  const list = (items: string[]) => (
    <ul className="mt-3 list-none p-0">
      {items.map((x) => <li key={x} className="relative border-t border-line py-2 pl-5 before:absolute before:left-0 before:top-[1.1rem] before:h-2 before:w-2 before:rounded-full before:content-[''] before:bg-[var(--dot)]">{x}</li>)}
    </ul>
  )

  return (
    <div style={{ '--dot': area.hex } as React.CSSProperties}>
      <div className="wrap mt-6">
      <div className={`${PASTEL[area.slug]} pastel forma-a p-[clamp(28px,5vw,60px)] text-tinta`}>
        <div className="grid items-center gap-6 md:grid-cols-[1.4fr_1fr]">
          <div>
            <span className={`lab ${TINTA[area.slug]}`}>{area.dimension} · {area.sub}</span>
            <h1 className="mb-4 mt-3.5">{area.nombre}{' '}<span className="mt-2 block text-[.42em] font-light italic leading-tight">en La Puebla de Alfindén</span></h1>
            <p className="text-[1.15rem]">{area.intro}</p>
            <p className={`mt-1 font-serif text-[1.35rem] italic ${TINTA[area.slug]}`}>{area.claim}</p>
            {sinCita ? (
              <a href={whatsappLink(area.slug.toUpperCase())} target="_blank" rel="noreferrer" className="btn mt-3">Muy pronto: te avisamos por WhatsApp</a>
            ) : SITE.reservasAbiertas ? (
              <Link to={`/reservar?area=${area.slug}`} className="btn mt-3">Reservar en {area.nombre}</Link>
            ) : (
              <a href={wa} target="_blank" rel="noreferrer" className="btn mt-3">Contactar por WhatsApp</a>
            )}
            {primera && <p className="mb-0 mt-4 text-[.95rem]"><span className="font-medium">{primera.servicio}:</span> {primera.precio} · {primera.detalle}</p>}
            <p className="mb-0 mt-3 text-[.85rem]">Atención presencial en La Puebla de Alfindén, cerca de {ZONA.municipios.slice(0, 2).join(' y ')}, y online. Las áreas concretas se definen en la primera valoración.</p>
          </div>
          <GraficoArea slug={area.slug} className="w-full max-w-[210px] justify-self-center md:max-w-[340px]" />
        </div>
      </div>
      </div>

      <div className="wrap">
        <section className="mt-14">
          <h2>{area.sub}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="tile"><span className="lab">Adultos</span>{list(area.adultos)}</div>
            <div className="tile"><span className="lab">Niños y adolescentes</span>{list(area.ninos)}</div>
          </div>
        </section>

        <section className="mt-20">
          <span className="lab">Cómo te acompañamos</span>
          <h2 className="mt-2">Así trabajamos en {area.nombre}</h2>
          <div className="steps">
            {area.pasos.map((p, i) => (
              <div key={p.titulo} className={`${area.soft} rounded-[32px] p-7`}>
                <span className="block font-serif text-[2.6rem] font-light italic leading-none">{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.descripcion}</p>
              </div>
            ))}
          </div>
        </section>

        {PROBLEMAS.some((x) => x.area === area.slug || x.otras.includes(area.slug)) && (
          <section className="mt-20">
            <span className="lab">En concreto</span>
            <h2 className="mt-2">Lo que tratamos en {area.nombre.toLowerCase()}</h2>
            <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {PROBLEMAS.filter((x) => x.area === area.slug || x.otras.includes(area.slug)).map((x) => (
                <Link key={x.slug} to={`/${x.slug}`} className={`${area.soft} flex flex-col rounded-[28px] p-6 no-underline transition-transform hover:-translate-y-1`}>
                  <span className="font-serif text-[1.45rem] leading-snug">{x.titulo}</span>
                  <span className="mt-auto pt-3 text-[.9rem] font-medium">Saber más →</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {tarifas && (
          <section id="precios" className="mt-20">
            <span className="lab">Precios y duración</span>
            <h2 className="mt-2">Tarifas de {area.nombre.toLowerCase()}</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-[1.4fr_1fr]">
              <ul className="tile m-0 list-none">
                {tarifas.tarifas.map((t) => (
                  <li key={t.servicio} className="flex items-start justify-between gap-4 border-t border-line py-3 first:border-t-0 first:pt-0">
                    <span className="min-w-0">
                      <span className="block leading-snug">{t.servicio}</span>
                      <span className="block text-[.82rem] text-soft">{t.detalle}</span>
                    </span>
                    <span className="shrink-0 font-serif text-[1.4rem] leading-none">{t.precio}</span>
                  </li>
                ))}
              </ul>
              <div className="tile">
                <span className="lab text-[.7rem]">Bonos</span>
                <ul className="m-0 mt-3 list-none space-y-2 p-0">
                  {tarifas.bonos.map((t) => (
                    <li key={t.servicio} className="flex items-start justify-between gap-3">
                      <span className="min-w-0 text-[.92rem] leading-snug">{t.servicio}<span className="block text-[.78rem] text-soft">{t.detalle}</span></span>
                      <span className="shrink-0 font-serif text-[1.2rem] leading-none">{t.precio}</span>
                    </li>
                  ))}
                </ul>
                {tarifas.nota && <p className="mb-0 mt-4 text-[.8rem] text-soft">{tarifas.nota}</p>}
                <Link to={`/tarifas#${area.slug}`} className="mt-4 inline-block text-[.9rem] font-medium">Ver todas las tarifas →</Link>
              </div>
            </div>
          </section>
        )}

        <FaqList items={faqServicio(area.slug)} titulo={`Preguntas frecuentes sobre ${area.nombre.toLowerCase()}`} className="mt-20" />

        <section className={`${area.soft} forma-b mt-20 p-[clamp(28px,5vw,52px)] text-center`}>
          <p className="mx-auto mb-3 max-w-[34ch] font-serif text-3xl">{area.ctaTitulo}</p>
          <p className="mx-auto mb-5 max-w-[52ch] text-soft">{area.ctaTexto}</p>
          {sinCita ? (
            <a href={whatsappLink(area.slug.toUpperCase())} target="_blank" rel="noreferrer" className="btn">Muy pronto: te avisamos por WhatsApp</a>
          ) : SITE.reservasAbiertas ? (
            <Link to={`/reservar?area=${area.slug}`} className="btn">Reservar cita</Link>
          ) : (
            <a href={wa} target="_blank" rel="noreferrer" className="btn">Hablar con el equipo</a>
          )}
          <p className="mb-0 mt-3 text-[.85rem] text-soft">También puedes llamarnos al {CONTACTO.telefono}.</p>
        </section>

        {ARTICULOS.some((x) => x.area === area.slug) && (
          <section className="mt-14">
            <span className="lab">Te puede interesar</span>
            <ul className="m-0 mt-3 list-none space-y-2 p-0">
              {ARTICULOS.filter((x) => x.area === area.slug).map((x) => (
                <li key={x.slug}><Link to={`/blog/${x.slug}`} className="font-serif text-[1.5rem]">{x.titulo}</Link></li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-20">
          <span className="lab">Trabajamos en equipo</span>
          <h2 className="mt-2">{area.nombre} junto a otras especialidades</h2>
          <ul className="m-0 mt-6 grid list-none gap-4 p-0 md:grid-cols-3">
            {CONEXIONES[area.slug].map((c) => {
              const otra = getArea(c.a)!
              return (
                <li key={c.a} className={`${otra.soft} rounded-[28px] p-6`}>
                  <span className="lab text-[.7rem]">{otra.nombre}</span>
                  <p className="mb-0 mt-2">{c.antes}<Link to={`/${c.a}`} className="font-medium underline">{c.enlace}</Link>{c.despues}</p>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="mt-14">
          <span className="lab">También en Sinestesya</span>
          <div className="mt-4 grid gap-3.5 sm:grid-cols-3">{AREAS.map((a, i) => a.slug !== area.slug && <AreaCard key={a.slug} area={a} i={i} compact />)}</div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[.9rem]">
            <Link to="/online" className="text-soft underline hover:text-ink">Atención online</Link>
            <Link to="/programas" className="text-soft underline hover:text-ink">Colegios y empresas</Link>
          </div>
        </section>
      </div>
    </div>
  )
}
