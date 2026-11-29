import { Link } from 'react-router-dom'
import AreaCard from '../components/AreaCard'
import { AREAS, CONTACTO } from '../services/areas'
import { SITE } from '../config'
import { useWhatsApp } from '../hooks/useWhatsApp'
import simbolo from '../assets/s-sinestesya.webp'

const COMO_TRABAJAMOS = [
  { titulo: 'Escucha y valoración', descripcion: 'Empezamos entendiendo a cada persona y su contexto, sin ideas preconcebidas.' },
  { titulo: 'Equipo coordinado', descripcion: 'Las cuatro disciplinas comparten objetivos y se comunican entre sí.' },
  { titulo: 'Todas las etapas', descripcion: 'Infancia, vida adulta y tercera edad, con un enfoque adaptado a cada una.' },
  { titulo: 'Cercanía', descripcion: 'Un centro de barrio en La Puebla de Alfindén, con atención presencial y online.' },
]

const PILARES = [
  {
    titulo: 'Nuestra misión',
    texto: 'Ofrecer una atención integral que una psicología, logopedia, fisioterapia y nutrición en un solo lugar, facilitando un enfoque holístico del bienestar para adultos y niños.',
    puntos: ['Atención integral en un solo espacio', 'Enfoque holístico y personalizado', 'Adaptado a cada etapa de la vida'],
    color: 'bg-amarillo/40', forma: 'rounded-[48px_48px_12px_48px]',
  },
  {
    titulo: 'Nuestra visión',
    texto: 'Ser el referente en La Puebla de Alfindén de atención multidisciplinar cercana, profesional y de calidad, donde mente, cuerpo y lenguaje trabajan en armonía.',
    puntos: ['Referente regional en bienestar integrado', 'Mente y cuerpo en armonía', 'Acceso universal a calidad'],
    color: 'bg-azul/40', forma: 'rounded-[48px_48px_48px_12px]',
  },
  {
    titulo: 'Nuestros valores',
    texto: 'Los pilares que guían cada interacción y decisión en nuestro centro, comprometidos con tu bienestar integral.',
    puntos: ['Confianza y seguridad', 'Escucha atenta y empática', 'Acompañamiento profesional', 'Excelencia en calidad'],
    color: 'bg-verde/40', forma: 'rounded-[48px_12px_48px_48px]',
  },
]

const VALORACION = [
  { titulo: 'Primer contacto', descripcion: 'Nos cuentas qué necesitas por teléfono o WhatsApp.' },
  { titulo: 'Valoración', descripcion: 'Los profesionales implicados valoran a la persona desde su disciplina.' },
  { titulo: 'Plan coordinado', descripcion: 'Ponemos en común lo observado y definimos objetivos compartidos.' },
  { titulo: 'Seguimiento', descripcion: 'Revisamos la evolución y ajustamos el plan con la persona y su familia.' },
]

export default function QuienesSomos() {
  const wa = useWhatsApp()
  return (
    <div className="wrap">
      <section className="mt-10 grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <span className="lab">Quiénes somos</span>
          <h1 className="mb-5 mt-3 text-[clamp(2.2rem,5vw,3.6rem)]">
            Sinestesya<span className="sr-only">,</span>{' '}
            <em className="mt-1 block text-[.62em] leading-tight text-[#B9664F] dark:text-naranja">centro multidisciplinar en La Puebla de Alfindén</em>
          </h1>
          <p className="text-[1.15rem]">Salud integral, en cada etapa de la vida. Psicología, logopedia, fisioterapia y nutrición bajo un mismo techo.</p>
          <p className="text-soft">
            En la sinestesia los sentidos se mezclan y se complementan. En Sinestesya hacemos lo mismo con la salud: las cuatro disciplinas se encuentran en un mismo centro para cuidar de la persona completa.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={wa} target="_blank" rel="noreferrer" className="btn">Hablar con el equipo</a>
            <a href={`tel:+34${CONTACTO.telefono.replace(/\s/g, '')}`} className="btn btn-alt">Llamar al {CONTACTO.telefono}</a>
          </div>
        </div>
        <div aria-hidden="true" className="relative mx-auto flex h-[360px] w-full max-w-[440px] items-center justify-center sm:h-[440px]">
          <span className="sy-crecer absolute left-[6%] top-[4%] h-[46%] w-[46%] rounded-full bg-amarillo/50" />
          <span className="sy-crecer absolute bottom-[2%] right-[6%] h-[42%] w-[42%] rounded-full bg-azul/50" style={{ animationDelay: '.15s' }} />
          <span className="sy-crecer absolute right-[16%] top-[9%] h-[32%] w-[32%] rounded-full bg-verde/50" style={{ animationDelay: '.3s' }} />
          <span className="sy-crecer absolute bottom-[9%] left-[13%] h-[28%] w-[28%] rounded-full bg-naranja/50" style={{ animationDelay: '.45s' }} />
          <img src={simbolo} alt="" width={125} height={180} className="sy-subir relative h-[78%] w-auto" style={{ animationDelay: '.5s' }} />
        </div>
      </section>

      <section className="mt-20">
        <span className="lab">Cuatro ideas que guían nuestro trabajo</span>
        <h2 className="mt-2">Cómo trabajamos</h2>
        <div className="steps md:!grid-cols-2 lg:!grid-cols-4">
          {COMO_TRABAJAMOS.map((item, i) => (
            <div key={item.titulo} className="rounded-[32px] bg-panel p-7">
              <span className="block font-serif text-[2.6rem] font-light italic leading-none">{i + 1}</span>
              <h3>{item.titulo}</h3>
              <p>{item.descripcion}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <span className="lab">Lo que nos mueve</span>
        <h2 className="mt-2">Misión, visión y valores</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {PILARES.map((p) => (
            <div key={p.titulo} className={`${p.color} ${p.forma} p-8`}>
              <h3>{p.titulo}</h3>
              <p className="mt-3 text-[.95rem]">{p.texto}</p>
              <ul className="m-0 list-none space-y-1.5 p-0 text-[.92rem]">
                {p.puntos.map((x) => (
                  <li key={x} className="relative pl-5 before:absolute before:left-0 before:top-[.6em] before:h-2 before:w-2 before:rounded-full before:bg-hoja before:content-['']">{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="forma-a mt-20 bg-panel p-[clamp(28px,5vw,56px)]">
        <span className="lab">Una sola puerta de entrada</span>
        <h2 className="mt-2">Valoración conjunta</h2>
        <p className="text-soft">Varios profesionales de Sinestesya valoran a la misma persona y trabajan con un único plan coordinado. Una sola puerta de entrada, una mirada completa: un equipo que se escucha y trabaja en la misma dirección.</p>
        <div className="steps md:!grid-cols-2 lg:!grid-cols-4">
          {VALORACION.map((item, i) => (
            <div key={item.titulo} className="border-t-2 border-naranja pt-3.5">
              <span className="block font-serif text-[2.6rem] font-light italic leading-none">{i + 1}</span>
              <h3>{item.titulo}</h3>
              <p className="mb-0">{item.descripcion}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <span className="lab">Cuatro disciplinas</span>
        <h2 className="mt-2">Nuestras especialidades</h2>
        <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">{AREAS.map((a, i) => <AreaCard key={a.slug} area={a} i={i} />)}</div>
      </section>

      <section className="pastel forma-b mt-20 bg-rosa p-[clamp(28px,5vw,56px)] text-center text-tinta">
        <h2>¡Comienza tu camino hoy!</h2>
        <p className="mx-auto text-[#4A3F3A]">Escríbenos y te orientamos hacia el profesional o la valoración que mejor encaje contigo.</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          {SITE.reservasAbiertas && <Link to="/reservar" className="btn">Reservar cita</Link>}
          <a href={wa} target="_blank" rel="noreferrer" className={SITE.reservasAbiertas ? 'btn btn-claro' : 'btn'}>Hablar con el equipo</a>
          <a href={`tel:+34${CONTACTO.telefono.replace(/\s/g, '')}`} className="btn btn-alt">Llamar al {CONTACTO.telefono}</a>
        </div>
        <Link to="/programas" className="mt-5 inline-block text-[.92rem] underline">Programas a medida para colegios y empresas</Link>
      </section>
    </div>
  )
}
