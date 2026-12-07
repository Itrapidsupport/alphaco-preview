import { asset } from '../lib/env'

/** Their logo (Alphaco new logo.png from alphacofireprotection.com), re-traced to a two-colour vector: gold + white on navy. */
export function Logo({ tone = 'color', className = '' }: { tone?: 'color' | 'white' | 'navy'; className?: string }) {
  const f = tone === 'white' ? 'alphaco-logo-white.svg' : tone === 'navy' ? 'alphaco-logo-navy.svg' : 'alphaco-logo.svg'
  return (
    <img src={asset('brand/' + f)} width={390} height={304} alt="Alphaco, established 1990"
      className={`block w-auto ${className}`} draggable={false} />
  )
}
