import { Link } from 'react-router-dom'
import Img from '../components/Img'
import { SvcIcon } from '../components/Icons'
import { CtaBand, PageHero } from '../components/ui'
import { SERVICES } from '../data/site'

export default function Services() {
  return (
    <>
      <PageHero kicker="Our services" title="Fire protection, security and electrical." img="electrical" position="40% 50%"
        lede="Integrated fire protection, security, and electrical services, including system design, installation, inspection, testing, maintenance, and repair." />
      <section className="bg-night py-24 sm:py-32">
        <ul className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <li key={s.slug} className="rv" style={{ ['--d' as string]: `${(i % 3) * 70}ms` }}>
              <Link to={`/services/${s.slug}`} className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-deep transition-colors hover:border-signal/60">
                <Img id={s.img} alt="" sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 30vw" reveal={false} className="aspect-[16/10]" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="flex flex-1 flex-col p-6">
                  <SvcIcon icon={s.icon} className={`h-7 w-7 ${s.slug.startsWith('fire') ? 'text-alarm' : 'text-signal'}`} />
                  <h2 className="mt-4 font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.015em] text-white">{s.title}</h2>
                  <p className="body mt-3 flex-1 text-[0.98rem]">{s.card}</p>
                  <span className="mt-5 text-[0.95rem] font-semibold text-signal">Learn more <span aria-hidden>→</span></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  )
}
