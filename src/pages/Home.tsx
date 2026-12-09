import { Link } from 'react-router-dom'
import AreaCard from '../components/AreaCard'
import Wave from '../components/Wave'
import FormasPortada from '../components/FormasPortada'
import { AREAS, CONTACTO, ZONA, listaY, zonaTexto } from '../services/areas'
import { RESENAS_GOOGLE, SITE, whatsappLink } from '../config'
import { useWhatsApp } from '../hooks/useWhatsApp'
import FaqList from '../components/Faq'
import { FAQ_INICIO } from '../services/faq'

const EXTRAS = [
  { to: '/online', color: 'bg-azul/40', label: 'Atención online', texto: 'Sesiones desde casa para que la distancia o el horario no sean un obstáculo.' },
  { to: '/programas', color: 'bg-amarillo/40', label: 'Colegios y empresas', texto: 'Charlas, talleres y programas de salud a medida para tu centro o empresa.' },
]

const EMPEZAR = [
  { si: 'A mi hijo/a le cuesta hablar, pronunciar o leer', to: '/logopedia', destino: 'Logopedia', color: 'bg-azul' },
  { si: 'Me siento con ansiedad, triste o desbordado/a', to: '/psicologia', destino: 'Psicología', color: 'bg-amarillo' },
  { si: 'Me duele la espalda, tengo una lesión o me han operado', to: '/fisioterapia', destino: 'Fisioterapia', color: 'bg-verde' },
  { si: 'Quiero comer mejor, controlar el peso o tengo colesterol o diabetes', to: '/nutricion', destino: 'Nutrición', color: 'bg-naranja' },
  { si: 'Mi bebé o niño pequeño va más despacio en su desarrollo', to: '/fisioterapia', destino: 'Estimulación temprana', color: 'bg-salvia' },
]
const ORIENTAME = whatsappLink('Hola, no sé por dónde empezar, ¿me orientáis?')

export default function Home() {
  const wa = useWhatsApp()
  return (
    <div className="wrap">
      <section className="pastel forma-a mt-6 grid items-center gap-10 bg-rosa p-[clamp(28px,5vw,60px)] text-tinta lg:grid-cols-[1.25fr_1fr]">
        <div>
        <span className="lab mb-4 block text-[#7A4B3E]">Sinestesya · Centro sanitario en La Puebla de Alfindén</span>
        <h1 className="max-w-[20ch] text-[clamp(2rem,4.4vw,3.2rem)]">Psicología, logopedia, fisio y nutrición en La Puebla</h1>
        <p className="mt-4 font-serif text-[clamp(1.25rem,2.2vw,1.55rem)] italic text-[#7A4B3E]">Cuidado integral, en cada etapa de la vida.</p>
        <p className="text-[1.05rem] text-[#4A3F3A]">Un mismo equipo para niños, adultos y mayores. Cuéntanos qué te pasa y te orientamos sobre por dónde empezar.</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {SITE.reservasAbiertas && <Link to="/reservar" className="btn">Reservar cita</Link>}
          <a href={`tel:+34${CONTACTO.telefono.replace(/\s/g, '')}`} className={`btn ${SITE.reservasAbiertas ? 'btn-claro' : ''}`}>Llamar al {CONTACTO.telefono}</a>
          <a href={wa} target="_blank" rel="noreferrer" className="btn btn-alt">Escribir por WhatsApp</a>
        </div>
        <p className="mb-0 mt-6 text-[.9rem] text-[#6A5750]">Presencial y online · {CONTACTO.horario.charAt(0).toUpperCase() + CONTACTO.horario.slice(1)} · {CONTACTO.direccion.split('\n')[0]}</p>
        </div>
        <FormasPortada />
      </section>

      <section id="por-donde-empiezo" className="mt-16">
        <span className="lab">Te orientamos</span>
        <h2 className="mt-2">¿Por dónde empiezo?</h2>
        <p className="text-soft">Elige la situación que más se parezca a la tuya. Si no lo tienes claro, escríbenos y te ayudamos a decidir.</p>
        <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {EMPEZAR.map((e) => (
            <Link key={e.to} to={e.to} className="group flex flex-col rounded-[28px] bg-panel p-6 no-underline transition-transform hover:-translate-y-1">
              <span className="text-[.82rem] text-soft">Si…</span>
              <span className="mt-1 font-serif text-[1.4rem] leading-snug">{e.si}</span>
              <span className="mt-auto flex items-center gap-2 pt-4 text-[.92rem] font-medium"><i className={`h-2.5 w-2.5 rounded-full ${e.color}`} />{e.destino} →</span>
            </Link>
          ))}
          <a href={ORIENTAME} target="_blank" rel="noreferrer" className="flex flex-col rounded-[28px] bg-tinta p-6 text-crema no-underline transition-transform hover:-translate-y-1">
            <span className="text-[.82rem] text-crema">Si…</span>
            <span className="mt-1 font-serif text-[1.4rem] leading-snug">No lo tengo claro</span>
            <span className="mt-auto pt-4 text-[.92rem] font-medium">Escríbenos por WhatsApp y te orientamos →</span>
          </a>
        </div>
      </section>
      <Wave className="mt-16 block h-auto w-full" />

      <section id="servicios" className="mt-12">
        <span className="lab">Cuatro caminos, un mismo propósito</span>
        <h2 className="mt-2">Nuestras especialidades</h2>
        <p className="text-soft">Psicología, logopedia, fisioterapia y nutrición se encuentran bajo un mismo techo para cuidar de la persona completa. Empieza por donde lo necesites; el resto del equipo se une cuando haga falta.</p>
        <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">{AREAS.map((a, i) => <AreaCard key={a.slug} area={a} i={i} />)}</div>
      </section>

      <section className="mt-20 grid gap-4 md:grid-cols-2">
        <div className="rounded-[32px] bg-panel p-8"><span className="lab text-[#8A6A1F] dark:text-amarillo">Adultos</span><h2 className="mt-2">Cada momento vital</h2><p>Ansiedad, estrés y depresión, duelo, autoestima, gestión emocional, relaciones y procesos vitales. También fisioterapia neurológica, nutrición deportiva y control de patologías.</p></div>
        <div className="rounded-[32px] bg-panel p-8"><span className="lab text-[#3F6A7E] dark:text-azul">Infancia y adolescencia</span><h2 className="mt-2">0 – 18 años</h2><p>Dificultades emocionales y de conducta, lenguaje y habla, lectoescritura y dislexia, fisioterapia pediátrica, alimentación infantil y orientación a familias.</p></div>
      </section>

      <section className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-[32px] bg-panel p-8"><span className="lab text-[#4D7254] dark:text-verde">Tercera edad</span><h2 className="mt-2">Autonomía y bienestar</h2><p>Acompañamiento emocional, estimulación cognitiva, movilidad y equilibrio, prevención de caídas y alimentación adaptada.</p></div>
        <div className="rounded-[32px] bg-panel p-8"><span className="lab text-[#9A513D] dark:text-naranja">Estimulación temprana</span><h2 className="mt-2">Bebés y primeros años</h2><p>Fisioterapia pediátrica y logopedia para estimular el desarrollo motor y del lenguaje de tu bebé o niño pequeño, con pautas para casa.</p></div>
      </section>

      <section className="mt-20">
        <span className="lab">Más formas de cuidarte</span>
        <h2 className="mt-2">Salud también donde tú estás</h2>
        <p className="text-soft">Además de la consulta en el centro, llevamos nuestro acompañamiento a casa, a los colegios y a las empresas.</p>
        <div className="mt-6 grid gap-3.5 md:grid-cols-2">
          {EXTRAS.map((e) => (
            <Link key={e.to} to={e.to} className={`${e.color} rounded-[32px] p-7 no-underline transition-transform hover:-translate-y-1`}>
              <h3 className="font-serif text-2xl">{e.label}</h3>
              <p className="mb-0 mt-2 text-[.95rem]">{e.texto}</p>
              <span className="mt-4 inline-block text-[.9rem] font-medium">Conocer más →</span>
            </Link>
          ))}
        </div>
      </section>

      <FaqList items={FAQ_INICIO} className="mt-20" />

      <section id="contacto" className="forma-b mt-20 bg-tinta p-[clamp(28px,5vw,56px)] text-crema">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-center">
          <div>
            <span className="lab text-amarillo">Contacto</span>
            <h2 className="mt-2">Te esperamos en La Puebla de Alfindén</h2>
            <p className="mb-2 text-crema/85">Elige cómo empezar: el resto del equipo se une cuando lo necesites.</p>
            <p className="mb-2 text-[.92rem] text-crema/85">Cerca de ti: atendemos a La Puebla de Alfindén, {zonaTexto()}, y a los barrios de {listaY(ZONA.zaragoza)} (Zaragoza).</p>
            <ul className="m-0 mt-4 list-none space-y-1.5 p-0 text-crema/85">
              <li>{CONTACTO.direccion.replace('\n', ' · ')} · <a href={CONTACTO.mapa} target="_blank" rel="noreferrer" className="underline">Cómo llegar</a></li>
              <li className="first-letter:uppercase">{CONTACTO.horario} · presencial y online</li>
              <li><a href={`mailto:${CONTACTO.email}`} className="underline">{CONTACTO.email}</a></li>
            </ul>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <a href={`tel:+34${CONTACTO.telefono.replace(/\s/g, '')}`} className="font-serif text-[2.2rem] text-crema no-underline">{CONTACTO.telefono}</a>
            {SITE.reservasAbiertas && <Link to="/reservar" className="btn btn-claro">Reservar cita</Link>}
            <a href={wa} target="_blank" rel="noreferrer" className={SITE.reservasAbiertas ? 'btn btn-alt' : 'btn btn-claro'}>Escríbenos por WhatsApp</a>
            {RESENAS_GOOGLE && <a href={RESENAS_GOOGLE} target="_blank" rel="noreferrer" className="text-[.92rem] underline">Ver reseñas en Google</a>}
          </div>
        </div>
      </section>
    </div>
  )
}
