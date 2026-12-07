import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Img from './Img'
import { Arrow, SvcIcon } from './Icons'
import { SITE } from '../data/site'

/** Inner-page hero: photo under a navy scrim, blueprint grid, big headline. */
export function PageHero({ kicker, title, lede, img, position, icon, children }: { kicker: string; title: ReactNode; lede?: string; img: string; position?: string; icon?: string; children?: ReactNode }) {
  return (
    <section className="grain relative isolate overflow-hidden bg-night">
      <Img id={img} alt="" priority sizes="(max-width: 899px) 190vw, 108vw" position={position} className="absolute inset-0 -z-20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,24,38,.96)_0%,rgba(2,24,38,.84)_45%,rgba(2,24,38,.4)_100%)] max-[899px]:bg-[linear-gradient(180deg,rgba(2,24,38,.6)_0%,rgba(2,24,38,.93)_70%)]" />
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(90deg,#000,transparent_70%)]" />
      <div className="wrap flex min-h-[78svh] flex-col justify-end pb-16 pt-36 sm:min-h-[88svh] sm:pb-24">
        <p className="kicker">{icon ? <SvcIcon icon={icon} className="h-5 w-5" /> : <span className="live-dot blue" />}{kicker}</p>
        <h1 className="d-xl mt-6 max-w-[16ch] text-[clamp(2.7rem,7.4vw,7.2rem)]">{title}</h1>
        {lede ? <p className="lede mt-7 max-w-[58ch]">{lede}</p> : null}
        {children}
      </div>
    </section>
  )
}

export function SectionHead({ kicker, title, lede, className = '', light = false }: { kicker: string; title: ReactNode; lede?: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={`max-w-3xl ${light ? 'on-light' : ''} ${className}`}>
      <p className="kicker rv">{kicker}</p>
      <h2 className={`d-lg mt-5 text-[clamp(2.3rem,5vw,4.4rem)] ${light ? 'text-ink' : ''}`}>{title}</h2>
      {lede ? <p className="lede rv mt-6">{lede}</p> : null}
    </div>
  )
}

/** Closing band: 24/7 service phone + quote. */
export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden border-t border-white/10 bg-deep" aria-labelledby="cta-h">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(70%_80%_at_70%_40%,#000,transparent)]" />
      <div aria-hidden className="absolute -right-40 top-1/2 -z-10 h-[620px] w-[620px] -translate-y-1/2 rounded-full bg-signal/15 blur-[120px]" />
      <div className="wrap grid gap-12 py-24 sm:py-36 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="kicker rv"><span className="live-dot" />24/7 service</p>
          <h2 id="cta-h" className="d-xl mt-6 text-[clamp(2.6rem,6.6vw,6.4rem)]">Looking out for your property, any time of day.</h2>
        </div>
        <div className="rv lg:col-span-5">
          <p className="body max-w-[44ch]">Planning to upgrade or install a new electrical or fire protection system? Contact us to schedule a consultation.</p>
          <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
            <a href={SITE.phoneHref} className="btn btn-primary">Call {SITE.phone}</a>
            <Link to="/contact#quote" className="btn btn-line">Request a quote <Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}
