import type { AreaSlug } from '../types'

/**
 * Enlaces entre especialidades («Trabajamos en equipo» en cada página de servicio).
 * Cada frase se compone de: antes + [enlace → /a] + despues.
 * El texto del enlace describe la página de destino (ayuda a Google y a la persona).
 */
export interface Conexion { a: AreaSlug; antes: string; enlace: string; despues: string }

export const CONEXIONES: Record<AreaSlug, Conexion[]> = {
  psicologia: [
    { a: 'logopedia', antes: 'Cuando a un niño le cuesta hablar, leer o escribir, muchas veces también lo pasa mal en clase o en casa. En esos casos trabajamos junto a ', enlace: 'logopedia infantil', despues: ' para atender a la vez el lenguaje y la parte emocional.' },
    { a: 'nutricion', antes: 'En los trastornos de la conducta alimentaria y en las dificultades en la relación con la comida, coordinamos el tratamiento con ', enlace: 'nutrición', despues: ' para cuidar a la vez las emociones y la alimentación.' },
    { a: 'fisioterapia', antes: 'El estrés y la ansiedad a veces también se notan en el cuerpo, como tensión o dolor. Si hace falta, ', enlace: 'fisioterapia', despues: ' se suma al plan.' },
  ],
  logopedia: [
    { a: 'psicologia', antes: 'Si las dificultades de lenguaje o de lectoescritura afectan a la autoestima o a la conducta, ', enlace: 'psicología infantil', despues: ' se une al plan. También trabajamos juntos en TDAH y TEA.' },
    { a: 'fisioterapia', antes: 'En bebés y niños pequeños, la estimulación temprana del lenguaje se coordina con la ', enlace: 'fisioterapia pediátrica', despues: ', que acompaña el desarrollo motor. En adultos, tras un ictus o un daño cerebral, también trabajamos en equipo.' },
    { a: 'nutricion', antes: 'Cuando hay dificultades para masticar o tragar, o un niño come muy pocos alimentos, trabajamos con ', enlace: 'nutrición infantil', despues: ' para que la alimentación sea segura y variada.' },
  ],
  fisioterapia: [
    { a: 'logopedia', antes: 'En la estimulación temprana, el desarrollo motor y el del lenguaje van de la mano, por eso nos coordinamos con ', enlace: 'logopedia infantil', despues: '. En la rehabilitación neurológica de adultos, logopedia se ocupa del habla y la deglución.' },
    { a: 'nutricion', antes: 'Para recuperarte de una lesión o rendir mejor en el deporte, la alimentación también cuenta: ', enlace: 'nutrición deportiva', despues: ' puede complementar tu tratamiento.' },
    { a: 'psicologia', antes: 'Cuando el dolor dura mucho tiempo o una lesión te frena, también pesa en el ánimo. Si lo necesitas, ', enlace: 'psicología', despues: ' te acompaña en ese proceso.' },
  ],
  nutricion: [
    { a: 'psicologia', antes: 'Si la relación con la comida está muy ligada a las emociones, o hay señales de un trastorno de la conducta alimentaria, trabajamos junto a ', enlace: 'psicología', despues: '.' },
    { a: 'logopedia', antes: 'En niños que comen muy pocos alimentos o tienen dificultades para masticar o tragar, nos coordinamos con ', enlace: 'logopedia infantil', despues: '.' },
    { a: 'fisioterapia', antes: 'En nutrición deportiva y en la recuperación de lesiones, ajustamos las pautas junto a ', enlace: 'fisioterapia', despues: '.' },
  ],
}
