import type { Area, AreaSlug } from '../types'

export const AREAS: Area[] = [
  {
    slug: 'psicologia', nombre: 'Psicología', dimension: 'Mente', bg: 'bg-amarillo', soft: 'bg-amarillo/40', hex: '#E9C979',
    sub: 'Bienestar emocional',
    intro: 'Acompañamos las emociones, la conducta y el desarrollo personal.',
    claim: 'Un espacio para entenderte con calma.',
    adultos: ['Ansiedad, estrés y depresión', 'Duelo y procesos vitales', 'Autoestima y gestión emocional', 'Trastornos de la conducta alimentaria (TCA)', 'Problemas de pareja'],
    ninos: ['Dificultades emocionales y de conducta', 'Ansiedad y miedos', 'Trastornos del aprendizaje', 'TDAH y TEA', 'Trastornos de la conducta alimentaria (TCA)', 'Abuso de pantallas'],
    pasos: [
      { titulo: 'Primera conversación', descripcion: 'Nos cuentas qué te preocupa y cómo te afecta en tu día a día.' },
      { titulo: 'Valoración emocional', descripcion: 'Exploramos juntos tu historia, tus recursos y tus objetivos.' },
      { titulo: 'Plan a tu ritmo', descripcion: 'Definimos sesiones y estrategias que puedas sostener en el tiempo.' },
    ],
    ctaTitulo: 'Tu bienestar emocional empieza por escucharte.',
    ctaTexto: 'Si sientes que algo te pesa, podemos ayudarte a ponerle nombre y a encontrar tu camino.',
    blob: 'M20 30c8-16 34-20 52-8 16 12 14 34 4 46-14 14-40 14-54 2C10 60 12 42 20 30z'
  },
  {
    slug: 'logopedia', nombre: 'Logopedia', dimension: 'Voz', bg: 'bg-azul', soft: 'bg-azul/40', hex: '#7FA3B5',
    sub: 'Comunicación y lenguaje',
    intro: 'Mejoramos la comunicación, el habla, la voz y la deglución.',
    claim: 'Comunicarse es poder contar quién eres.',
    adultos: ['Voz y disfonías', 'Tartamudez', 'Trastornos del habla y del lenguaje', 'Disfagia y rehabilitación tras daño cerebral', 'Afasia y rehabilitación neurológica'],
    ninos: ['Estimulación temprana del lenguaje', 'Retraso y trastornos del lenguaje', 'Dificultades del habla', 'Lectoescritura y dislexia', 'Deglución y alimentación'],
    pasos: [
      { titulo: 'Escucha y observación', descripcion: 'Conocemos cómo se comunica la persona y qué necesita mejorar.' },
      { titulo: 'Valoración del lenguaje', descripcion: 'Analizamos habla, voz, lenguaje o deglución según cada caso.' },
      { titulo: 'Terapia personalizada', descripcion: 'Trabajamos con ejercicios y estrategias adaptadas a cada edad.' },
    ],
    ctaTitulo: 'Que las palabras vuelvan a fluir.',
    ctaTexto: 'Da igual la edad: siempre hay margen para mejorar la comunicación y la deglución.',
    blob: 'M24 24c14-14 44-12 56 6 10 16 4 40-14 50-18 8-44 0-50-20-4-14 0-28 8-36z'
  },
  {
    slug: 'fisioterapia', nombre: 'Fisioterapia', dimension: 'Cuerpo', bg: 'bg-verde', soft: 'bg-verde/40', hex: '#8DAA91',
    sub: 'Movimiento y funcionalidad',
    intro: 'Recuperamos el movimiento y cuidamos la funcionalidad del cuerpo.',
    claim: 'Moverte mejor, con menos dolor.',
    adultos: ['Dolor de espalda y cervical', 'Lesiones musculares y articulares', 'Rehabilitación postquirúrgica y deportiva', 'Fisioterapia neurológica', 'Movilidad y prevención de caídas', 'Suelo pélvico'],
    ninos: ['Fisioterapia pediátrica y desarrollo motor', 'Alteraciones posturales', 'Estimulación temprana', 'Lesiones deportivas', 'Rehabilitación neurológica infantil', 'Problemas respiratorios'],
    pasos: [
      { titulo: 'Valoración del movimiento', descripcion: 'Exploramos tu dolor, tu postura y cómo te mueves.' },
      { titulo: 'Tratamiento y ejercicio', descripcion: 'Combinamos técnicas manuales y movimiento para recuperar funcionalidad.' },
      { titulo: 'Progreso y prevención', descripcion: 'Revisamos tu evolución y te damos pautas para evitar recaídas.' },
    ],
    ctaTitulo: 'Recupera el movimiento que te importa.',
    ctaTexto: 'Desde una molestia puntual hasta una rehabilitación completa, te acompañamos paso a paso.',
    blob: 'M16 40c6-20 30-30 50-22 20 8 26 30 16 48-10 18-36 22-52 10C12 68 10 52 16 40z'
  },
  {
    slug: 'nutricion', nombre: 'Nutrición', dimension: 'Alimento', bg: 'bg-naranja', soft: 'bg-naranja/40', hex: '#DF9A87',
    sub: 'Salud y equilibrio',
    intro: 'Diseñamos una alimentación a tu medida para cada etapa.',
    claim: 'Comer bien, sin obsesiones ni prohibiciones.',
    adultos: ['Control de peso', 'Educación nutricional', 'Nutrición deportiva', 'Patologías: colesterol, diabetes e hipertensión', 'Embarazo y lactancia', 'Alimentación en la tercera edad', 'Alergias e intolerancias alimentarias'],
    ninos: ['Alimentación infantil y adolescente', 'Selectividad alimentaria', 'Hábitos saludables en familia', 'Patologías digestivas', 'Nutrición deportiva', 'Trastornos de la conducta alimentaria (TCA)'],
    pasos: [
      { titulo: 'Conocemos tus hábitos', descripcion: 'Hablamos de tu alimentación, tu rutina y tus objetivos.' },
      { titulo: 'Plan a tu medida', descripcion: 'Diseñamos una pauta realista, adaptada a tus gustos y tu salud.' },
      { titulo: 'Seguimiento cercano', descripcion: 'Ajustamos el plan contigo para que sea sostenible en el tiempo.' },
    ],
    ctaTitulo: 'Una alimentación que encaja contigo.',
    ctaTexto: 'Sin dietas imposibles: aprendemos a comer mejor para sentirte mejor.',
    blob: 'M22 22c16-10 42-8 54 8 12 16 6 40-10 48-16 8-40 2-48-16-6-14-2-32 4-40z'
  },
]
export const getArea = (slug?: string): Area | undefined => AREAS.find((a) => a.slug === slug)
export const isAreaSlug = (s: unknown): s is AreaSlug => AREAS.some((a) => a.slug === s)
/**
 * Zona de atención presencial: municipios y barrios cercanos a La Puebla de Alfindén.
 * Se usa en la portada, las especialidades, las preguntas frecuentes y los datos para Google.
 */
export const ZONA = {
  municipios: ['Alfajarín', 'Nuez de Ebro', 'Osera de Ebro', 'Villamayor de Gállego', 'Villafranca de Ebro'],
  zaragoza: ['Santa Isabel', 'Movera', 'Montañana'],
}
/** ['a', 'b', 'c'] → «a, b y c» */
export const listaY = (x: string[]) => (x.length > 1 ? `${x.slice(0, -1).join(', ')} y ${x[x.length - 1]}` : x.join(''))
/** «Alfajarín, Nuez de Ebro, … y Villafranca de Ebro» */
export const zonaTexto = () => listaY(ZONA.municipios)

export const CONTACTO = {
  telefono: '602 533 313',
  email: 'hola@sinestesya.es',
  direccion: 'Calle Fuertes, 1 Bis\n50171 La Puebla de Alfindén (Zaragoza)',
  web: 'sinestesya.es',
  /** Enlace a Google Maps (solo enlace: no se incrusta el mapa para no añadir cookies). */
  mapa: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Calle Fuertes 1 Bis, 50171 La Puebla de Alfindén, Zaragoza'),
  horario: 'de lunes a viernes, de 9\u00a0h a 21\u00a0h'
}

/** Fondo pastel sólido de cada especialidad (cabeceras de página; se lee igual en modo oscuro). */
export const PASTEL: Record<AreaSlug, string> = {
  psicologia: 'bg-[#F6E8C4]', logopedia: 'bg-[#DCE9EF]', fisioterapia: 'bg-[#DCE8DE]', nutricion: 'bg-[#F8DED5]',
}
/** Color de texto oscuro de cada especialidad, para etiquetas sobre el pastel (contraste AA). */
export const TINTA: Record<AreaSlug, string> = {
  psicologia: 'text-[#7A5C17]', logopedia: 'text-[#3F6A7E]', fisioterapia: 'text-[#4D7254]', nutricion: 'text-[#9A513D]',
}
/** Color fuerte de cada especialidad (formas decorativas). */
export const FUERTE: Record<AreaSlug, string> = {
  psicologia: '#E9C979', logopedia: '#A9C6D3', fisioterapia: '#9DBBA2', nutricion: '#EDA58F',
}
