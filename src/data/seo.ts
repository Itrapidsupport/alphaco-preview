/** Per-route SEO, used at runtime (lib/Seo.tsx) and at build time (scripts/postbuild.mjs). Preview = noindex. */
import { SERVICES, SITE } from './site'

export type SeoEntry = { path: string; title: string; description: string; jsonld?: unknown }

// Canonical points at the preview URL (this is not alphacofireprotection.com and must never claim to be).
export const ORIGIN = 'https://itrapidsupport.github.io/alphaco-preview'
export const canonical = (path: string) => ORIGIN + (path === '/' ? '/' : path.replace(/\/+$/, '') + '/')

const ORG = {
  '@type': 'LocalBusiness',
  '@id': ORIGIN + '/#org',
  name: 'Alphaco',
  url: 'https://alphacofireprotection.com/',
  email: SITE.email,
  telephone: '+1-416-222-0274',
  foundingDate: '1990',
  areaServed: 'Greater Toronto Area',
  address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.regionShort, postalCode: SITE.postal, addressCountry: 'CA' },
}
const graph = (...nodes: unknown[]) => ({ '@context': 'https://schema.org', '@graph': [ORG, ...nodes] })
const T = (t: string) => `${t} | Alphaco Fire Protection`

export const SEO: SeoEntry[] = [
  { path: '/', title: 'Alphaco | Fire Alarm Inspection & Commercial Electrical Services in Toronto', description: 'Fire alarm, sprinkler, extinguisher, emergency lighting, electrical and security services from downtown Toronto since 1990. 24/7 service across the GTA.', jsonld: graph() },
  { path: '/about', title: T('About and Company Profile'), description: 'Established in 1990. A full-service life safety, security, and electrical contractor for commercial, residential, and industrial properties across the GTA.' },
  { path: '/services', title: T('Services'), description: 'Fire alarm systems, fire sprinklers and hydrants, extinguishers, emergency lighting, integration testing, consulting, commercial electrical and security.' },
  ...SERVICES.map((s) => ({ path: `/services/${s.slug}`, title: T(s.title), description: s.lead.slice(0, 158) })),
  { path: '/contact', title: T('Contact'), description: `Service phone ${SITE.phone}, main phone ${SITE.main}. ${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}. 24/7 service.` },
]
const NF: SeoEntry = { path: '/404', title: T('Page not found'), description: 'This page could not be found.' }

export function seoFor(pathname: string): SeoEntry {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  const p = (pathname.startsWith(base) ? pathname.slice(base.length) : pathname).replace(/\/+$/, '') || '/'
  return SEO.find((e) => e.path === p) ?? NF
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
export function headHtml(path: string): string {
  const e = seoFor(path)
  const out = [`<title>${esc(e.title)}</title>`, `<meta name="description" content="${esc(e.description)}" />`, `<meta property="og:title" content="${esc(e.title)}" />`, `<meta property="og:description" content="${esc(e.description)}" />`]
  if (e.path !== '/404') out.push(`<link rel="canonical" href="${canonical(e.path)}" />`)
  if (e.jsonld) out.push(`<script type="application/ld+json">${JSON.stringify(e.jsonld).replace(/</g, '\\u003c')}</script>`)
  return out.join('\n    ')
}
