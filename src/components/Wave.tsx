export default function Wave({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 600 120" aria-hidden="true">
      <defs><linearGradient id="wv">
        <stop offset="0" stopColor="#8DAA91" /><stop offset=".24" stopColor="#8DAA91" />
        <stop offset=".34" stopColor="#E8987F" /><stop offset=".5" stopColor="#E8987F" />
        <stop offset=".6" stopColor="#9DB7C4" /><stop offset=".76" stopColor="#9DB7C4" />
        <stop offset=".86" stopColor="#D9B96E" /><stop offset="1" stopColor="#D9B96E" />
      </linearGradient></defs>
      <path d="M10 70C80 10 140 10 200 60S320 110 390 60S510 10 590 52" fill="none" stroke="url(#wv)" strokeWidth="9" strokeLinecap="round" />
    </svg>
  )
}
