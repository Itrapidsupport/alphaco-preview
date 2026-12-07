import type { ReactElement } from 'react'
export const Arrow = () => <span aria-hidden className="arr">→</span>

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

/** Line glyphs for each service. */
export function SvcIcon({ icon, className = 'h-6 w-6' }: { icon: string; className?: string }) {
  const p: Record<string, ReactElement> = {
    alarm: <><circle {...S} cx="12" cy="12" r="7.5" /><circle {...S} cx="12" cy="12" r="3" /><path {...S} d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2" /></>,
    sprinkler: <><path {...S} d="M9 3h6M12 3v5" /><path {...S} d="M8 8h8l-1.5 3h-5z" /><path {...S} d="M7 15l-1.5 2.5M12 15v3M17 15l1.5 2.5M9.5 19.5l-.8 1.5M14.5 19.5l.8 1.5" /></>,
    extinguisher: <><rect {...S} x="8" y="8" width="8" height="13" rx="3" /><path {...S} d="M10.5 8V5.5h3V8" /><path {...S} d="M13.5 5.5H18l-1.5 2.5M10.5 5.5H8a2 2 0 0 0-2 2v3" /></>,
    light: <><rect {...S} x="3" y="7" width="18" height="7" rx="1.5" /><circle {...S} cx="8" cy="10.5" r="1.6" /><circle {...S} cx="16" cy="10.5" r="1.6" /><path {...S} d="M6 17l-1.5 2.5M12 17v3M18 17l1.5 2.5" /></>,
    integration: <><circle {...S} cx="12" cy="12" r="2.4" /><circle {...S} cx="4.5" cy="5" r="1.6" /><circle {...S} cx="19.5" cy="5" r="1.6" /><circle {...S} cx="4.5" cy="19" r="1.6" /><circle {...S} cx="19.5" cy="19" r="1.6" /><path {...S} d="M5.7 6.2l4.5 4.2M18.3 6.2l-4.5 4.2M5.7 17.8l4.5-4.2M18.3 17.8l-4.5-4.2" /></>,
    consult: <><path {...S} d="M6 3h9l4 4v14H6z" /><path {...S} d="M15 3v4h4" /><path {...S} d="M9 12h7M9 15h7M9 18h4" /></>,
    electrical: <><path {...S} d="M13 2.5L5.5 13.5H11l-1 8 7.5-11H12z" /></>,
    security: <><path {...S} d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z" /><path {...S} d="M9 12l2.2 2.2L15.5 10" /></>,
    clock: <><circle {...S} cx="12" cy="12" r="9" /><path {...S} d="M12 7v5l3.2 2" /></>,
  }
  return <svg viewBox="0 0 24 24" className={className} aria-hidden>{p[icon] ?? p.integration}</svg>
}

export const PhoneIcon = ({ className = 'h-[22px] w-[22px]' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11 11 0 0 0 7.2 7.2l1.4-2.1 4.2 1.6V19a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2z" /></svg>
)
