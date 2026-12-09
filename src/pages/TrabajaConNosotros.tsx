import { Link } from 'react-router-dom'
import { CONTACTO } from '../services/areas'
import { EMPRESA, SITE, whatsappLink } from '../config'

/**
 * «Trabaja con nosotros». Cada puesto abierto es una entrada de OFERTAS.
 * Cuando no haya ninguno, deja la lista vacía: la página sigue invitando a mandar el CV.
 * Los datos para Google (JobPosting) se generan en `src/seo.ts` a partir de esta lista.
 */
export interface Oferta {
  id: string
  puesto: string
  resumen: string
  queHaras: string[]
  queOfrecemos: string[]
  queNecesitas: string[]
  seValora: string[]
  /** Fecha de publicación (AAAA-MM-DD). */
  publicada: string
  /** Hasta cuándo está abierta (AAAA-MM-DD). Revísala o amplíala al caducar. */
  hasta: string
}

const asunto = (puesto: string) => `Candidatura: ${puesto}`

export const OFERTAS: Oferta[] = [
  {
    id: 'logopeda',
    puesto: 'Logopeda (media jornada)',
    resumen: `En Sinestesya abrimos${SITE.apertura ? ` en ${SITE.apertura}` : ''} un centro de salud integral donde psicología, fisioterapia, nutrición y logopedia trabajan juntas. Buscamos al o la logopeda que complete el equipo y que quiera construir el servicio desde el principio, con pacientes derivados por el propio centro.`,
    queHaras: [
      'Evaluar e intervenir en dificultades de lenguaje, habla y lectoescritura en infancia, y en estimulación temprana.',
      'Coordinarte con psicología infantil, nutrición y fisioterapia en casos compartidos.',
      'Sesiones presenciales y, si te encaja, online.',
      'Participar, si quieres, en charlas y talleres para colegios y familias.',
    ],
    queOfrecemos: [
      'Contrato laboral o colaboración como autónomo/a, como prefieras.',
      'Media jornada: unas 20 horas a la semana repartidas en 3 o 4 días, a convenir.',
      'Salario por encima de convenio.',
      'Sala propia equipada, agenda, recepción y reservas gestionadas por el centro.',
      'Pacientes derivados desde el propio centro y difusión del servicio en la web: no tienes que captar tú.',
      'Un equipo pequeño y multidisciplinar en La Puebla de Alfindén, junto a Zaragoza.',
    ],
    queNecesitas: [
      'Grado en Logopedia (o diplomatura o título homologado).',
      'Colegiación en el Colegio Profesional de Logopedas de Aragón, o tramitarla antes de empezar.',
      'Certificado negativo del Registro Central de Delincuentes Sexuales (trabajarás con menores).',
      'Si eliges la colaboración: alta como autónomo/a y seguro de responsabilidad civil profesional, o disposición a tenerlos al incorporarte.',
      'Experiencia en logopedia infantil (prácticas incluidas).',
    ],
    seValora: [
      'Atención temprana, dislexia y lectoescritura, TEA o sistemas aumentativos de comunicación.',
      'Experiencia en terapia online.',
    ],
    publicada: '2026-12-09',
    hasta: '2027-03-31',
  },
]

function Lista({ titulo, items, color }: { titulo: string; items: string[]; color: string }) {
  return (
    <div>
      <h3 className="mb-3">{titulo}</h3>
      <ul className="m-0 list-none space-y-2 p-0">
        {items.map((x) => (
          <li key={x} className="flex items-start"><span className={`mr-3 mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${color}`} />{x}</li>
        ))}
      </ul>
    </div>
  )
}

export default function TrabajaConNosotros() {
  return (
    <div className="wrap">
      <section className="pastel forma-a mt-6 bg-[#DCE9EF] p-[clamp(28px,6vw,60px)] text-tinta">
        <span className="lab">Trabaja con nosotros</span>
        <h1 className="mb-3 mt-3">Únete a Sinestesya<span className="sr-only">:</span>{' '}<span className="mt-2 block text-[.42em] font-light italic leading-tight">profesionales de la salud en La Puebla de Alfindén</span></h1>
        <p className="max-w-[62ch] text-[1.15rem]">Somos un equipo de psicología, fisioterapia, nutrición y logopedia que trabaja de forma coordinada, con niños, adultos y mayores. Buscamos profesionales que quieran crecer con nosotros, con contrato o como colaboradores autónomos.</p>
        {OFERTAS.length > 0 && (
          <a href={`#${OFERTAS[0].id}`} className="btn mt-2">Ver {OFERTAS.length === 1 ? 'la oferta abierta' : 'las ofertas abiertas'}</a>
        )}
      </section>

      {OFERTAS.map((o) => (
        <article key={o.id} id={o.id} className="mt-16 scroll-mt-28">
          <span className="lab">Oferta abierta</span>
          <h2 className="mt-2">{o.puesto}</h2>
          <p className="max-w-[70ch] text-soft">{o.resumen}</p>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <Lista titulo="Qué harás" items={o.queHaras} color="bg-azul" />
            <Lista titulo="Qué ofrecemos" items={o.queOfrecemos} color="bg-verde" />
            <Lista titulo="Qué necesitas" items={o.queNecesitas} color="bg-amarillo" />
            <Lista titulo="Se valora" items={o.seValora} color="bg-naranja" />
          </div>
          <div className="forma-b mt-10 bg-azul/40 p-[clamp(28px,5vw,52px)]">
            <h3 className="mb-2">Cómo presentar tu candidatura</h3>
            <p className="mb-5 max-w-[62ch]">
              Envía tu CV y dos líneas sobre ti a <a href={`mailto:${CONTACTO.email}?subject=${encodeURIComponent(asunto(o.puesto))}`} className="underline">{CONTACTO.email}</a> con el asunto «{asunto(o.puesto)}». Si prefieres hablar antes, escríbenos por WhatsApp al {CONTACTO.telefono}.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${CONTACTO.email}?subject=${encodeURIComponent(asunto(o.puesto))}`} className="btn">Enviar mi CV</a>
              <a href={whatsappLink(`Hola, me interesa la oferta de ${o.puesto} de Sinestesya.`)} target="_blank" rel="noreferrer" className="btn btn-alt">Preguntar por WhatsApp</a>
            </div>
          </div>
        </article>
      ))}

      <section className="mt-20 rounded-[32px] bg-panel p-[clamp(28px,5vw,52px)]">
        <h2 className="mt-0">¿No ves tu puesto?</h2>
        <p className="mb-0 max-w-[62ch] text-soft">
          Si eres profesional sanitario y te gustaría colaborar con Sinestesya, escríbenos a <a href={`mailto:${CONTACTO.email}?subject=${encodeURIComponent('Candidatura espontánea')}`} className="underline">{CONTACTO.email}</a>. Usaremos tu CV solo para los procesos de selección del centro.
        </p>
        <p className="mb-0 mt-4 max-w-[62ch] text-[.85rem] text-soft">
          Responsable: {EMPRESA.razonSocial}. Finalidad: valorar tu candidatura. Base legal: tu solicitud. Conservamos tu CV hasta cerrar el proceso y como máximo tres meses, salvo que nos autorices a guardarlo hasta un año para futuras ofertas. No lo cedemos a terceros. Puedes ejercer tus derechos en {EMPRESA.email}. Más información en la <Link to="/privacidad" className="underline">política de privacidad</Link>. Por favor, no incluyas datos de salud ni fotografía si no son necesarios.
        </p>
      </section>

      <nav aria-label="Más páginas" className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-[.9rem]">
        <Link to="/quienes-somos" className="text-soft underline hover:text-ink">Quiénes somos</Link>
        <Link to="/logopedia" className="text-soft underline hover:text-ink">Logopedia en Sinestesya</Link>
      </nav>
    </div>
  )
}
