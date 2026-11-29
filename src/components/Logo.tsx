import logo from '../assets/logo-sinestesya.webp'

/** Logotipo de Sinestesya (WebP 520 px, nítido en pantallas de alta densidad; fondo transparente). El original en PNG está en src/assets. */
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <img src={logo} alt="Sinestesya" width={520} height={482} decoding="async" className={`block h-auto w-full object-contain ${className}`} />
  )
}
