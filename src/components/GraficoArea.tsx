import type { ReactElement } from 'react'
import type { AreaSlug } from '../types'

/**
 * Ilustración de la cabecera de cada especialidad: la forma orgánica de la disciplina
 * con un dibujo de línea encima, en la misma línea que los iconos de la portada.
 * Psicología · Desenredar, Logopedia · Conversación, Fisioterapia · Columna en S,
 * Nutrición · Plato con calma. Animación suave; con «reducir movimiento» se ve quieta.
 */
const CREMA = '#FFF9F2'
const SERIF = '"Fraunces Variable", Fraunces, Georgia, serif'

const BLOB: Record<AreaSlug, string> = {
  psicologia: 'M20 30c8-16 34-20 52-8 16 12 14 34 4 46-14 14-40 14-54 2C10 60 12 42 20 30z',
  logopedia: 'M24 24c14-14 44-12 56 6 10 16 4 40-14 50-18 8-44 0-50-20-4-14 0-28 8-36z',
  fisioterapia: 'M16 40c6-20 30-30 50-22 20 8 26 30 16 48-10 18-36 22-52 10C12 68 10 52 16 40z',
  nutricion: 'M22 22c16-10 42-8 54 8 12 16 6 40-10 48-16 8-40 2-48-16-6-14-2-32 4-40z',
}

const Forma = ({ slug, fill }: { slug: AreaSlug; fill: string }) => <path fill={fill} d={BLOB[slug]} transform="scale(2)" />

function Psicologia() {
  // Desenredar: una línea enredada que se suelta hasta volverse un trazo sereno.
  return (
    <>
      <Forma slug="psicologia" fill="#E9C979" />
      <ellipse cx="128" cy="62" rx="20" ry="14" fill={CREMA} opacity=".35" />
      <path className="sy-dibujo" pathLength={1} fill="none" stroke={CREMA} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round"
        d="M26 118C24 80 70 78 62 110S28 128 44 98S94 74 86 116S70 142 98 112C114 94 132 96 146 108S168 118 178 100" />
      <circle className="sy-aparecer" cx="178" cy="100" r="6.5" fill="#7A5C17" style={{ animationDelay: '2.4s' }} />
    </>
  )
}

function Logopedia() {
  // Conversación: dos bocadillos que dialogan; en el pequeño, tres puntos «escribiendo».
  return (
    <>
      <Forma slug="logopedia" fill="#A9C6D3" />
      <g className="sy-aparecer" style={{ animationDelay: '.3s' }}>
        <path fill="#7FA3B5" d="M70 46h54a26 26 0 0 1 26 26v8a26 26 0 0 1-26 26H80l-22 16 3-19a26 26 0 0 1-17-23v-8a26 26 0 0 1 26-26z" />
        <text x="97" y="86" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="26" fill={CREMA}>ma·má</text>
      </g>
      <g className="sy-aparecer" style={{ animationDelay: '.8s' }}>
        <g className="sy-flotar">
          <path fill={CREMA} d="M119 112h28a23 23 0 0 1 0 46h-4l3 12-16-12h-11a23 23 0 0 1 0-46z" />
          <circle className="sy-parpadeo" cx="117" cy="135" r="5" fill="#3F6A7E" />
          <circle className="sy-parpadeo" cx="133" cy="135" r="5" fill="#3F6A7E" style={{ animationDelay: '.2s' }} />
          <circle className="sy-parpadeo" cx="149" cy="135" r="5" fill="#3F6A7E" style={{ animationDelay: '.4s' }} />
        </g>
      </g>
    </>
  )
}

const VERTEBRAS: [number, number, number][] = [[96, 44, -8], [112, 61, -2], [120, 79, 6], [108, 97, 10], [90, 115, 6], [80, 133, -2], [88, 151, -8]]

function Fisioterapia() {
  // Columna en S: vértebras como cantos rodados que dibujan la S del logo y se balancean.
  return (
    <>
      <Forma slug="fisioterapia" fill="#9DBBA2" />
      <g className="sy-balanceo">
        <path fill="none" stroke={CREMA} strokeWidth={2} strokeLinecap="round" opacity=".5" d="M88 32C120 46 128 78 106 98S72 136 94 164" />
        {VERTEBRAS.map(([x, y, r], i) => (
          <g key={y} className="sy-aparecer" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
            <rect x={x - 21} y={y - 7} width="42" height="14" rx="7" fill={CREMA} transform={`rotate(${r} ${x} ${y})`} />
          </g>
        ))}
        {VERTEBRAS.slice(1).map(([x, y], i) => (
          <circle key={y} cx={(x + VERTEBRAS[i][0]) / 2} cy={y - 9} r="2.6" fill="#4D7254" />
        ))}
      </g>
    </>
  )
}

function Nutricion() {
  // Plato con calma: tres alimentos en los colores de las otras disciplinas, sin raciones marcadas.
  return (
    <g className="sy-flotar">
      <Forma slug="nutricion" fill="#EDA58F" />
      <circle cx="98" cy="98" r="62" fill={CREMA} />
      <circle cx="98" cy="98" r="49" fill="none" stroke="#F8DED5" strokeWidth={3} />
      <path className="sy-aparecer" style={{ animationDelay: '.3s' }} fill="#9DBBA2" d="M70 84c6-16 30-18 38-4 6 12-6 24-22 22-12-2-20-8-16-18z" />
      <path className="sy-aparecer" style={{ animationDelay: '.45s' }} fill="#E9C979" d="M104 72c14-6 30 2 30 16 0 10-12 14-24 10-12-4-16-20-6-26z" />
      <path className="sy-aparecer" style={{ animationDelay: '.6s' }} fill="#EDA58F" d="M84 112c10-6 34-6 42 4 6 10-8 20-24 18-18-2-26-14-18-22z" />
    </g>
  )
}

const DIBUJOS: Record<AreaSlug, () => ReactElement> = { psicologia: Psicologia, logopedia: Logopedia, fisioterapia: Fisioterapia, nutricion: Nutricion }

export default function GraficoArea({ slug, className = '' }: { slug: AreaSlug; className?: string }) {
  const Dibujo = DIBUJOS[slug]
  return (
    <svg key={slug} viewBox="0 0 200 200" aria-hidden="true" className={`sy-grafico block h-auto overflow-visible ${className}`}>
      <Dibujo />
    </svg>
  )
}
