import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Img from '../components/Img'
import { Arrow, SvcIcon } from '../components/Icons'
import { CtaBand, SectionHead } from '../components/ui'
import { ABOUT, OCCUPANCIES, SERVICES, SITE } from '../data/site'
import { prefersReduced } from '../motion/env'

function Hero() {
  useEffect(() => {
    if (prefersReduced()) return
    let tl: { kill: () => void } | null = null
    import('../motion/gsap').then(({ gsap }) => {
      const sec = document.querySelector('[data-hero]')
      if (!sec) return
      const t = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: 0.6 } })
      t.to('[data-hero-copy]', { yPercent: -14, opacity: 0.2, ease: 'none' }, 0)
      t.to('[data-hero-img]', { yPercent: 8, scale: 1.06, ease: 'none' }, 0)
      tl = t
    })
    return () => { tl?.kill() }
  }, [])
  return (
    <section data-hero className="grain relative isolate flex min-h-[max(100svh,640px)] items-end overflow-hidden bg-night" aria-labelledby="hero-h">
      <div data-hero-img className="absolute inset-0 -z-20">
        <Img id="team-rack" alt="Two Alphaco technicians in hard hats working at an equipment rack" priority sizes="(max-width: 899px) 220vw, 110vw" position="62% 40%" className="h-full w-full" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,24,38,.95)_0%,rgba(2,24,38,.78)_42%,rgba(2,24,38,.2)_100%)] max-[899px]:bg-[linear-gradient(180deg,rgba(2,24,38,.35)_0%,rgba(2,24,38,.7)_40%,rgba(2,24,38,.97)_78%)]" />
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(90deg,#000,transparent_60%)]" />
      <div data-hero-copy className="wrap pb-16 pt-40 sm:pb-24">
        <p className="kicker"><span className="live-dot" />Established 1990. 24/7 service.</p>
        <h1 id="hero-h" className="hero-h d-xl mt-6 max-w-[15ch] text-[clamp(2.8rem,7.2vw,7.4rem)]">Fire alarm inspection and commercial electrical services in Toronto.</h1>
        <p className="lede mt-7 max-w-[52ch]">Based in downtown Toronto, we serve clients across the GTA with scheduled maintenance and responsive service calls.</p>
        <div className="mt-9 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
          <a href={SITE.phoneHref} className="btn btn-primary">Call 24/7 {SITE.phone}</a>
          <Link to="/contact#quote" className="btn btn-line">Request a quote <Arrow /></Link>
        </div>
      </div>
    </section>
  )
}

function ServiceList() {
  const [hover, setHover] = useState<string | null>(null)
  const prev = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = prev.current
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0
    const mv = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY }
    const tick = () => { x += (tx - x) * 0.14; y += (ty - y) * 0.14; el.style.transform = `translate3d(${x + 28}px, ${y - 120}px, 0)`; raf = requestAnimationFrame(tick) }
    window.addEventListener('pointermove', mv, { passive: true }); raf = requestAnimationFrame(tick)
    return () => { window.removeEventListener('pointermove', mv); cancelAnimationFrame(raf) }
  }, [])
  const imgs = Array.from(new Set(SERVICES.map((s) => s.img)))
  return (
    <section className="relative bg-night py-24 sm:py-36" aria-labelledby="svc-h">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead kicker="Our services" title={<span id="svc-h">Fire protection, security and electrical, from one contractor.</span>} />
          <p className="body rv max-w-[42ch]">{ABOUT.whatWeDo}</p>
        </div>
        <ul className="mt-14 border-t border-white/12" onMouseLeave={() => setHover(null)}>
          {SERVICES.map((s, i) => (
            <li key={s.slug} className="rv border-b border-white/12" style={{ ['--d' as string]: `${(i % 4) * 60}ms` }} onMouseEnter={() => setHover(s.img)}>
              <Link to={`/services/${s.slug}`} className="svc-row group grid gap-4 py-6 sm:py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,5fr)_auto] md:items-center md:gap-10">
                <span className="flex items-center gap-4">
                  <SvcIcon icon={s.icon} className={`h-7 w-7 shrink-0 ${s.slug.startsWith('fire') ? 'text-alarm' : 'text-signal'}`} />
                  <span className="font-display text-[clamp(1.55rem,3vw,2.7rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-white transition-colors group-hover:text-signal">{s.short}</span>
                </span>
                <span className="body max-w-[52ch] text-[0.98rem]">{s.card}</span>
                <span aria-hidden className="hidden h-12 w-12 place-items-center rounded-full border border-white/20 text-white transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-signal group-hover:bg-signal group-hover:text-night md:grid">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div ref={prev} aria-hidden className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[340px] md:block" style={{ transform: 'translate3d(-999px,-999px,0)' }}>
        {imgs.map((id) => (
          <div key={id} className={`absolute inset-x-0 top-0 aspect-[4/3] overflow-hidden rounded-md transition-[opacity,scale] duration-500 ${hover === id ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
            <Img id={id} alt="" sizes="340px" reveal={false} className="h-full w-full" />
          </div>
        ))}
      </div>
    </section>
  )
}

function Band() {
  return (
    <section className="grain relative isolate flex min-h-[86svh] items-end overflow-hidden bg-night" aria-labelledby="band-h">
      <Img id="sprinkler" alt="Red fire sprinkler risers, valves and piping in a sprinkler room" sizes="(max-width: 899px) 220vw, 112vw" className="absolute inset-0 -z-20" position="50% 50%" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(2,24,38,.3)_0%,rgba(2,24,38,.15)_35%,rgba(2,24,38,.94)_100%)]" />
      <div className="wrap pb-16 sm:pb-24">
        <p className="kicker rv"><span className="live-dot" />24/7 service</p>
        <h2 id="band-h" className="d-xl mt-6 max-w-[16ch] text-[clamp(2.6rem,7.4vw,7.4rem)]">Always looking out for you and your property.</h2>
        <div className="rv mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="body max-w-[50ch] text-[1.08rem]">Fire sprinkler systems and fire hydrants: inspections, service, and installation. Our services extend to hydrant and underground piping.</p>
          <a href={SITE.phoneHref} className="btn btn-primary self-start sm:self-auto">Call {SITE.phone}</a>
        </div>
      </div>
    </section>
  )
}

function Why() {
  const facts = [
    { k: '1990', v: 'Established in 1990, a full-service life safety, security, and electrical contractor.' },
    { k: '24/7', v: 'Service at any time of the day, with multiple departments dedicated to 24/7 service.' },
    { k: 'GTA', v: 'Head office in the heart of downtown Toronto, serving clients throughout the greater GTA area.' },
    { k: 'CFAA + ESA', v: 'Affiliated with the Canadian Fire Alarm Association (C.F.A.A.) and the Electrical Safety Authority (ESA).' },
  ]
  return (
    <section className="on-light relative bg-paper py-24 text-ink sm:py-36" aria-labelledby="why-h">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="kicker rv">Our story</p>
            <h2 id="why-h" className="d-md mt-4 text-[clamp(2rem,4vw,3.3rem)] text-ink">Protecting people, property, and critical infrastructure.</h2>
            <p className="body rv mt-7 max-w-[52ch]">{ABOUT.story}</p>
            <Link to="/about" className="btn btn-line rv mt-9">About Alphaco <Arrow /></Link>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Img id="electrical" alt="Alphaco technician testing an electrical panel with a meter" sizes="(max-width: 1023px) 92vw, 56vw" className="aspect-[16/10] rounded-lg" position="40% 50%" />
          <dl className="mt-12 border-t border-ink/15">
            {facts.map((f, i) => (
              <div key={f.k} className="rv grid gap-2 border-b border-ink/15 py-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] sm:items-baseline sm:gap-8" style={{ ['--d' as string]: `${i * 70}ms` }}>
                <dt className="text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.035em] text-blue font-display">{f.k}</dt>
                <dd className="text-[1.05rem] leading-relaxed text-ink-mute">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Occupancies() {
  return (
    <section className="relative bg-night py-24 sm:py-36" aria-labelledby="occ-h">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead kicker="Who we serve" title={<span id="occ-h">Every class of occupancy.</span>} />
          <p className="body rv mt-7 max-w-[48ch]">An extensive client list that includes various classes of occupancies, with 24/7 service to ensure the highest standards of fire protection across all these properties.</p>
        </div>
        <ul className="grid gap-px self-end overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2 lg:col-span-7">
          {OCCUPANCIES.map((o, i) => (
            <li key={o} className="rv flex min-h-[88px] items-center gap-4 bg-night p-5 sm:last:col-span-2" style={{ ['--d' as string]: `${(i % 4) * 50}ms` }}>
              <span className="font-display text-sm font-semibold text-signal">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-[1.02rem] leading-snug text-white">{o}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Quote() {
  return (
    <section className="relative border-t border-white/10 bg-night py-24 sm:py-32" aria-label="A word from our president">
      <div className="wrap">
        <figure className="mx-auto max-w-4xl">
          <blockquote data-lit className="font-display text-[clamp(1.7rem,3.6vw,3.2rem)] font-semibold leading-[1.1] tracking-[-0.02em]">“{ABOUT.quote}”</blockquote>
          <figcaption className="rv mt-8 text-[1.02rem] text-mute"><span className="font-semibold text-white">{SITE.president}</span>, President</figcaption>
        </figure>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <section className="relative bg-night py-24 sm:py-36" aria-label="Who we are">
        <div className="wrap">
          <p className="kicker rv">Alphaco, established 1990</p>
          <p data-lit className="mt-10 max-w-[24ch] font-display text-[clamp(2rem,5vw,4.8rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
            A full-service life safety, security, and electrical contractor supporting commercial, residential, and industrial properties.
          </p>
          <p className="body rv mt-10 max-w-[62ch]">{ABOUT.compliance}</p>
        </div>
      </section>
      <ServiceList />
      <Band />
      <Why />
      <Occupancies />
      <Quote />
      <CtaBand />
    </>
  )
}
