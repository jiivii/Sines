export type AreaSlug = 'psicologia' | 'logopedia' | 'fisioterapia' | 'nutricion'
export type Paciente = 'adulto' | 'nino'
export type Modalidad = 'online' | 'presencial'

export interface Paso {
  titulo: string
  descripcion: string
}

export interface Area {
  slug: AreaSlug
  nombre: string
  dimension: string
  bg: string // clases Tailwind completas (deben aparecer literales para que se generen)
  soft: string
  hex: string
  sub: string
  intro: string
  claim: string
  adultos: string[]
  ninos: string[]
  pasos: Paso[]
  ctaTitulo: string
  ctaTexto: string
  blob: string
}
export interface ReservaInput {
  area: AreaSlug; paciente: Paciente; modalidad: Modalidad; edad?: number; servicio: string; fecha: string; hora: string
  nombre: string; telefono: string; email: string; notas?: string; web?: string
}
