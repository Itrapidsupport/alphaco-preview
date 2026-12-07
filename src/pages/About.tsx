import { Link } from 'react-router-dom'
import Img from '../components/Img'
import { Arrow } from '../components/Icons'
import { CtaBand, PageHero, SectionHead } from '../components/ui'
import { ABOUT, OCCUPANCIES } from '../data/site'

export default function About() {
  return (
    <>
      <PageHero kicker="Established in 1990" title="Services at Alphaco." img="lobby" position="50% 50%" lede={ABOUT.established} />
      <section className="bg-night py-24 sm:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead kicker="Our story" title="Dependable, code-compliant systems." />
            <p className="body rv mt-8 max-w-[58ch]">{ABOUT.story2}</p>
            <p className="body rv mt-5 max-w-[58ch]">{ABOUT.story}</p>
          </div>
          <div className="lg:col-span-6">
            <Img id="fire-panel" alt="Technician checking on a fire alarm panel" sizes="(max-width: 1023px) 92vw, 46vw" className="aspect-[4/3] rounded-lg" />
          </div>
        </div>
      </section>
      <section className="on-light bg-paper py-24 text-ink sm:py-32" aria-labelledby="what-h">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <p className="kicker rv">What we do</p>
            <h2 id="what-h" className="d-md mt-4 text-[clamp(1.9rem,3.6vw,3rem)] text-ink">Design, installation, inspection, testing, maintenance, and repair.</h2>
            <p className="body rv mt-6 max-w-[56ch]">{ABOUT.whatWeDo}</p>
            <p className="body rv mt-5 max-w-[56ch]">{ABOUT.expertise}</p>
            <Link to="/services" className="btn btn-line rv mt-8">All services <Arrow /></Link>
          </div>
          <div>
            <p className="kicker rv">Compliance and standards</p>
            <p className="body rv mt-4 max-w-[56ch]">{ABOUT.compliance}</p>
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-ink/10 sm:grid-cols-3">
              {ABOUT.codes.map((c) => (
                <div key={c.k} className="rv bg-paper p-5">
                  <dt className="font-display text-[1.6rem] font-semibold leading-none text-blue">{c.k}</dt>
                  <dd className="mt-2 text-[0.92rem] leading-snug text-ink-mute">{c.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section className="bg-night py-24 sm:py-32" aria-labelledby="prof-h">
        <div className="wrap">
          <SectionHead kicker="Company profile" title={<span id="prof-h">A dynamic and fully comprehensive company.</span>}
            lede="Known for exceptional 24/7 service, with the ability to handle all your needs, including fire protection, so you have peace of mind regarding your property." />
          <div className="mt-14 grid gap-px overflow-hidden rounded-lg bg-white/10 md:grid-cols-2">
            {ABOUT.profile.map((p, i) => (
              <article key={p.t} className="rv bg-night p-7 sm:p-10" style={{ ['--d' as string]: `${(i % 2) * 80}ms` }}>
                <h3 className="font-display text-[1.5rem] font-semibold tracking-[-0.015em] text-white">{p.t}</h3>
                <p className="body mt-4">{p.b}</p>
              </article>
            ))}
          </div>
          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="kicker rv">Full coverage of occupancy classes</p>
              <p className="body rv mt-4">Our extensive client list covers all classes of occupancies.</p>
            </div>
            <ul className="flex flex-wrap gap-2 lg:col-span-8">
              {OCCUPANCIES.map((o) => <li key={o} className="rv rounded-full border border-white/15 px-4 py-2.5 text-[0.95rem] text-ice/90">{o}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
