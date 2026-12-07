import { useState, type FormEvent } from 'react'
import { PageHero } from '../components/ui'
import { INTERESTS, SITE } from '../data/site'
import { Arrow } from '../components/Icons'

/**
 * Quote request: PREVIEW ONLY. The form validates and shows a confirmation, but nothing is sent anywhere.
 * At go-live (NK's OK) it gets wired to alphaco@rogers.com.
 */
function QuoteForm() {
  const [done, setDone] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const miss = ['name', 'email', 'phone'].filter((k) => !String(f.get(k) ?? '').trim())
    if (miss.length) { setErr('Add your name, email and phone so the team can reach you.'); setDone(false); return }
    setErr(null)
    setDone(true)
  }
  return (
    <form onSubmit={submit} noValidate action="#quote" className="rounded-lg border border-white/12 bg-deep p-6 sm:p-10" aria-labelledby="q-h">
      <h2 id="q-h" data-nosplit className="text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-tight tracking-[-0.02em] font-display">Drop us a line</h2>
      <p className="body mt-3">Tell us about your property and what you need. Our team will get back to you.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {[
          { n: 'name', l: 'Name', t: 'text', a: 'name', r: true },
          { n: 'company', l: 'Company or property', t: 'text', a: 'organization' },
          { n: 'email', l: 'Email', t: 'email', a: 'email', r: true },
          { n: 'phone', l: 'Phone', t: 'tel', a: 'tel', r: true },
        ].map((x) => (
          <label key={x.n} className="block">
            <span className="mb-2 block text-sm font-semibold text-ice/85">{x.l}{x.r ? <span className="text-signal"> *</span> : null}</span>
            <input name={x.n} type={x.t} autoComplete={x.a} required={x.r} className="field" />
          </label>
        ))}
      </div>
      <fieldset className="mt-7">
        <legend className="mb-3 text-sm font-semibold text-ice/85">I’m interested in</legend>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((i) => (
            <label key={i} className="relative cursor-pointer">
              <input type="checkbox" name="interest" value={i} className="peer sr-only" />
              <span className="inline-flex min-h-[42px] items-center rounded-full border border-white/20 px-4 text-[0.9rem] text-ice/85 transition-colors peer-checked:border-signal peer-checked:bg-signal peer-checked:text-night peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-signal">{i}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-7 block">
        <span className="mb-2 block text-sm font-semibold text-ice/85">Message</span>
        <textarea name="details" rows={5} className="field min-h-[140px] resize-y" />
      </label>
      {err ? <p role="alert" className="mt-5 text-[0.95rem] font-semibold text-alarm">{err}</p> : null}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-primary">Send request <Arrow /></button>
        <p className="text-sm text-mute">Design preview: this form is not connected yet and sends nothing.</p>
      </div>
      {done ? <p role="status" className="mt-6 rounded-md border border-signal/40 bg-signal/10 p-4 text-[0.95rem]">Preview only: your request was not sent. Please call <a className="underline" href={SITE.phoneHref}>{SITE.phone}</a> or email <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p> : null}
    </form>
  )
}

export default function Contact() {
  return (
    <>
      <PageHero kicker="Contact us" title="Fire protection services in Toronto." img="toronto-flatiron" position="50% 55%"
        lede="With our head office located in the heart of downtown Toronto, we are ideally positioned to provide fire protection services to clients throughout the greater GTA area." />
      <section className="bg-night py-20 sm:py-28" id="quote">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rv rounded-lg border border-alarm/40 bg-alarm/[0.07] p-6 sm:p-8">
              <p className="flex items-center gap-3 text-sm font-semibold text-ice/85"><span className="live-dot" />Service phone, 24/7</p>
              <a href={SITE.phoneHref} className="mt-3 block text-[clamp(2.2rem,5vw,3.2rem)] font-semibold leading-none tracking-[-0.03em] text-white font-display">{SITE.phone}</a>
            </div>
            <dl className="mt-10 space-y-7">
              <div className="rv">
                <dt className="text-sm font-semibold text-mute">Main phone</dt>
                <dd className="mt-2"><a href={SITE.mainHref} className="link-u text-[1.1rem] text-white">{SITE.main}</a></dd>
              </div>
              <div className="rv">
                <dt className="text-sm font-semibold text-mute">Email</dt>
                <dd className="mt-2"><a href={`mailto:${SITE.email}`} className="link-u break-all text-[1.1rem] text-white">{SITE.email}</a></dd>
              </div>
              <div className="rv">
                <dt className="text-sm font-semibold text-mute">Head office</dt>
                <dd className="mt-2 text-[1.1rem] leading-relaxed text-white">Alphaco<br />{SITE.street}<br />{SITE.city}, {SITE.region} {SITE.postal}</dd>
                <dd className="mt-3"><a href={SITE.mapsHref} target="_blank" rel="noopener noreferrer" className="link-u font-semibold text-signal">Get directions ↗</a></dd>
              </div>
              <div className="rv">
                <dt className="text-sm font-semibold text-mute">Hours</dt>
                <dd className="mt-2 max-w-[40ch] text-[1.02rem] leading-relaxed text-ice/90">{SITE.hours}</dd>
              </div>
            </dl>
          </div>
          <div className="rv lg:col-span-7"><QuoteForm /></div>
        </div>
      </section>
    </>
  )
}
