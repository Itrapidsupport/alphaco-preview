import { Link, useParams } from 'react-router-dom'
import { SvcIcon } from '../components/Icons'
import { CtaBand, PageHero } from '../components/ui'
import { SERVICES, SITE, svc } from '../data/site'
import NotFound from './NotFound'

export default function Service() {
  const { slug = '' } = useParams()
  const s = svc(slug)
  if (!s) return <NotFound />
  const others = SERVICES.filter((o) => o.slug !== s.slug)
  return (
    <>
      <PageHero kicker="Service" icon={s.icon} title={s.title} img={s.img} lede={s.lead} position="50% 45%">
        <div className="mt-9 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
          <a href={SITE.phoneHref} className="btn btn-primary">Call 24/7 {SITE.phone}</a>
          <Link to="/contact#quote" className="btn btn-line">Request a quote</Link>
        </div>
      </PageHero>
      <section className="bg-night py-24 sm:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {(s.intro ?? [s.card]).map((p) => <p key={p} className="lede rv mb-6 max-w-[48ch]">{p}</p>)}
          </div>
          <div className="space-y-10 lg:col-span-7">
            {s.groups.map((g) => (
              <div key={g.title} className="rv">
                <h2 className="font-display text-[1.6rem] font-semibold tracking-[-0.015em] text-white">{g.title}</h2>
                <ul className="mt-5 border-t border-white/12">
                  {g.items.map((it) => (
                    <li key={it} className="flex items-start gap-4 border-b border-white/12 py-4 text-[1.05rem] text-ice/90">
                      <span aria-hidden className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-signal" />{it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-white/10 bg-night py-20" aria-labelledby="more-h">
        <div className="wrap">
          <h2 id="more-h" className="kicker">More services</h2>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/services/${o.slug}`} className="flex min-h-[64px] items-center gap-3 rounded-md border border-white/10 px-4 py-3 text-[0.98rem] font-medium text-white transition-colors hover:border-signal/60">
                  <SvcIcon icon={o.icon} className={`h-5 w-5 shrink-0 ${o.slug.startsWith('fire') ? 'text-alarm' : 'text-signal'}`} />{o.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
