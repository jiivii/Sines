import s from '../assets/s-sinestesya.webp'

/**
 * Animación de la portada: las cuatro formas de las especialidades crecen una tras otra,
 * se dibuja el icono de cada una y al final aparece la S del logo en el centro.
 * Dura unos 2 segundos y se reproduce una vez; con «reducir movimiento» se muestra quieta.
 */
const FORMAS = [
  { color: 'bg-amarillo', forma: 'rounded-[80px_80px_16px_80px]', icono: (
    <><path pathLength={1} d="M9.5 3.5a2.8 2.8 0 0 0-2.8 2.4A3 3 0 0 0 4.5 11a3 3 0 0 0 1 4.6 3 3 0 0 0 3.6 4.1 2.6 2.6 0 0 0 2.9-2.6V6a2.5 2.5 0 0 0-2.5-2.5z" /><path pathLength={1} d="M14.5 3.5a2.8 2.8 0 0 1 2.8 2.4A3 3 0 0 1 19.5 11a3 3 0 0 1-1 4.6 3 3 0 0 1-3.6 4.1A2.6 2.6 0 0 1 12 17.1" /></>
  ) },
  { color: 'bg-azul', forma: 'rounded-[80px_80px_80px_16px]', icono: (
    <path pathLength={1} d="M20.5 11.5a8.5 8 0 0 1-12.3 7.2L3.5 20.5l1.6-4.4A8.5 8 0 1 1 20.5 11.5z" />
  ) },
  { color: 'bg-verde', forma: 'rounded-[80px_16px_80px_80px]', icono: (
    <><circle pathLength={1} cx="12" cy="4.6" r="2" /><path pathLength={1} d="M4 8.5c2.8.9 5.4 1.4 8 1.4s5.2-.5 8-1.4" /><path pathLength={1} d="M12 10v5" /><path pathLength={1} d="M12 15l-3.8 5.5M12 15l3.8 5.5" /></>
  ) },
  { color: 'bg-naranja', forma: 'rounded-[16px_80px_80px_80px]', icono: (
    <><path pathLength={1} d="M12 8c-1.8-1.4-5.6-1.6-7 1.2-1.5 3 -.6 7.6 2 10.3 1.4 1.5 3 1.4 5 .5 2 .9 3.6 1 5-.5 2.6-2.7 3.5-7.3 2-10.3-1.4-2.8-5.2-2.6-7-1.2z" /><path pathLength={1} d="M12 8c0-2 .9-3.6 2.8-4.5" /></>
  ) },
]

export default function FormasPortada() {
  return (
    <div aria-hidden="true" className="relative mx-auto grid w-full max-w-[300px] grid-cols-2 gap-3 sm:max-w-[420px] sm:gap-3.5">
      {FORMAS.map((f, i) => (
        <div key={f.color} className={`${f.color} ${f.forma} sy-crecer flex aspect-square items-center justify-center`} style={{ animationDelay: `${0.3 + i * 0.15}s` }}>
          <svg className="sy-icono h-12 w-12 sm:h-14 sm:w-14" viewBox="0 0 24 24" fill="none" stroke="#FFF9F2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={{ animationDelay: `${0.8 + i * 0.15}s` }}>
            {f.icono}
          </svg>
        </div>
      ))}
      <div className="sy-crecer absolute left-1/2 top-1/2 -ml-[52px] -mt-[52px] flex h-[104px] w-[104px] items-center justify-center rounded-full bg-crema shadow-[0_0_0_8px_#F8DED5] sm:-ml-[59px] sm:-mt-[59px] sm:h-[118px] sm:w-[118px]" style={{ animationDelay: '1.6s' }}>
        <img src={s} alt="" width={125} height={180} className="h-[66px] w-auto sm:h-[74px]" />
      </div>
    </div>
  )
}
