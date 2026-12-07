/**
 * Every fact and line of copy below comes from alphacofireprotection.com (harvested 2026-12-07 into ../harvest/raw).
 * Nothing invented: no reviews, stats, years or certifications beyond what their site states
 * (established 1990, 24/7 service, CFAA + ESA affiliation, the codes they list). Service-page groupings re-arrange
 * their own sentences; wording is theirs or a light edit of it.
 */

export const SITE = {
  name: 'Alphaco',
  legal: 'Alphaco',
  street: '126 Dundas Street East',
  city: 'Toronto',
  region: 'Ontario',
  regionShort: 'ON',
  postal: 'M5B 1E2',
  phone: '416-402-9796',
  phoneHref: 'tel:+14164029796',
  main: '416-222-0274',
  mainHref: 'tel:+14162220274',
  email: 'alphaco@rogers.com',
  hours: 'With 24/7 service, Alphaco is always looking out for you and your property’s needs.',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=126+Dundas+Street+East%2C+Toronto%2C+ON+M5B+1E2',
  president: 'Ali Rabiei',
}

export type Service = {
  slug: string
  short: string
  title: string
  icon: 'alarm' | 'sprinkler' | 'extinguisher' | 'light' | 'integration' | 'consult' | 'electrical' | 'security'
  img: string
  imgAlt: string
  card: string
  lead: string
  intro?: string[]
  groups: { title: string; items: string[] }[]
}

export const SERVICES: Service[] = [
  {
    slug: 'fire-alarm-systems',
    short: 'Fire alarm systems',
    title: 'Fire alarm systems and inspections',
    icon: 'alarm',
    img: 'fire-panel',
    imgAlt: 'Technician checking on a fire alarm panel',
    card: 'Design, install, and upgrade fire alarm systems for new and existing buildings.',
    lead: 'Design, install, and upgrade fire alarm systems for new and existing buildings.',
    intro: ['Fire alarm services include inspections, service, and installation. We also specialize in retrofitting fire alarm systems, with expert design and installation.'],
    groups: [
      { title: 'What we do', items: ['New installations and system design', 'Upgrades, retrofits, and expansions', 'Inspections, service, and installation', 'Fire panel service in Toronto and surrounding areas'] },
      { title: 'Where we work', items: ['Commercial, industrial, institutional, and residential properties'] },
      { title: 'Standards', items: ['Code-compliant to NFPA, ULC, and Ontario Building Code (OBC)'] },
    ],
  },
  {
    slug: 'fire-sprinkler-systems',
    short: 'Fire sprinkler systems',
    title: 'Fire sprinkler systems and hydrants',
    icon: 'sprinkler',
    img: 'sprinkler',
    imgAlt: 'Red fire sprinkler risers, valves and piping in a sprinkler room',
    card: 'Complete sprinkler system installation and modernization to meet building needs.',
    lead: 'Complete sprinkler system installation and modernization to meet building needs.',
    intro: ['Our fire sprinkler systems and fire hydrants are available for inspections, service, and installation. Our services extend to hydrant and underground piping.'],
    groups: [
      { title: 'Sprinkler systems', items: ['New system design and setup', 'Retrofits, modifications, and enhancements', 'Inspections, service, and installation', 'Applicable across all building types'] },
      { title: 'Hydrants and piping', items: ['Fire hydrant inspections, service, and installation', 'Hydrant and underground piping'] },
    ],
  },
  {
    slug: 'fire-extinguishers',
    short: 'Extinguishers, hoses and cabinets',
    title: 'Fire extinguishers, hoses and cabinets',
    icon: 'extinguisher',
    img: 'extinguishers',
    imgAlt: 'Bright, modern building lobby with lounge seating',
    card: 'Thorough fire extinguisher inspections, along with hoses and cabinets.',
    lead: 'We provide thorough fire extinguisher inspections, along with hoses and cabinets, ensuring compliance and safety.',
    groups: [
      { title: 'What we do', items: ['Fire extinguisher inspections', 'Hoses and cabinets', 'ULC inspections, service, and installations'] },
    ],
  },
  {
    slug: 'emergency-lighting',
    short: 'Emergency lighting',
    title: 'Emergency lighting',
    icon: 'light',
    img: 'emergency-light',
    imgAlt: 'Bright, modern building lobby with lounge seating',
    card: 'Emergency lighting inspections, service, and installation, including retrofits.',
    lead: 'Emergency lighting inspections, service, and installation.',
    intro: ['We specialize in retrofitting emergency lighting systems with expert design and installation.'],
    groups: [
      { title: 'What we do', items: ['Inspections, service, and installation', 'Retrofitting of emergency lighting systems', 'Expert design and installation'] },
    ],
  },
  {
    slug: 'integration-compliance-testing',
    short: 'Integration and compliance testing',
    title: 'System integration and compliance testing',
    icon: 'integration',
    img: 'team-rack',
    imgAlt: 'Two Alphaco technicians working at an equipment rack',
    card: 'End-to-end testing to confirm life-safety systems function together as intended.',
    lead: 'End-to-end testing to confirm life-safety systems function together as intended.',
    groups: [
      { title: 'What we do', items: ['CAN/ULC-S1001 integration testing', 'Smoke control and smoke management testing', 'Documentation support for compliance records'] },
    ],
  },
  {
    slug: 'consulting-engineering',
    short: 'Consulting and engineering',
    title: 'Consulting and engineering',
    icon: 'consult',
    img: 'toronto-towers',
    imgAlt: 'Downtown Toronto skyline over a frozen lake',
    card: 'Life safety audits, fire safety plans, code consulting, engineering and design.',
    lead: 'Consulting and engineering, which encompasses life safety audits, fire safety plans, and code consulting. Our team excels in engineering and design to meet all your safety needs.',
    intro: ['If you’re planning to upgrade or install a new electrical or fire protection system, contact us today to schedule a consultation. Our experienced technicians will assess your current setup and provide expert recommendations, whether it’s optimizing your existing system or implementing a new solution tailored to your needs.'],
    groups: [
      { title: 'Consulting', items: ['Life safety audits', 'Fire safety plans', 'Code consulting'] },
      { title: 'Engineering', items: ['Engineering and design'] },
    ],
  },
  {
    slug: 'commercial-electrical',
    short: 'Commercial electrical',
    title: 'Commercial electrical services',
    icon: 'electrical',
    img: 'electrical',
    imgAlt: 'Alphaco technician testing an electrical panel with a meter',
    card: 'Electrical projects, including inspections, service, and installation.',
    lead: 'We are a full-service life safety, security, and electrical contractor supporting commercial, residential, and industrial properties.',
    intro: ['Electrical projects include inspections, service, and installation, performed in accordance with the Canadian Electrical Code (CEC) and local Authority Having Jurisdiction (AHJ) requirements.'],
    groups: [
      { title: 'What we do', items: ['Electrical projects: inspections, service, and installation', 'Design, installation, inspection, testing, maintenance, and repair'] },
      { title: 'Affiliation', items: ['ESA (Electrical Safety Authority)'] },
    ],
  },
  {
    slug: 'security-systems',
    short: 'Security and monitoring',
    title: 'Security systems and monitoring',
    icon: 'security',
    img: 'cctv',
    imgAlt: 'Two Alphaco technicians working at an equipment rack',
    card: 'Intercom, card access controls and CCTV, plus monitoring services.',
    lead: 'Intercom, card access controls, and CCTV: inspections, service, and installation. Monitoring services.',
    groups: [
      { title: 'Our security services include', items: ['Intercom', 'Card access controls', 'CCTV', 'Inspections, service, and installation', 'Monitoring services'] },
    ],
  },
]

export const svc = (slug: string) => SERVICES.find((s) => s.slug === slug)

export const NAV = [
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

export const ABOUT = {
  story: 'Alphaco was built on a commitment to protecting people, property, and critical infrastructure through reliable, code-compliant fire protection solutions. With a focus on quality workmanship, regulatory precision, and long-term client relationships, we support projects from installation through ongoing inspection and service.',
  established: 'We are a full-service life safety, security, and electrical contractor supporting commercial, residential, and industrial properties. Our work is grounded in technical expertise, code compliance, and a commitment to reliable service.',
  story2: 'Our company was built to deliver dependable, code-compliant systems in environments where safety and reliability matter most. By combining hands-on experience with a disciplined approach to standards and service, we support clients from initial installation through long-term maintenance and compliance.',
  whatWeDo: 'We provide integrated fire protection, security, and electrical services, including system design, installation, inspection, testing, maintenance, and repair. Our approach is practical, compliant, and tailored to the specific needs of each property.',
  compliance: 'Our work is performed in accordance with applicable Ontario and Canadian fire and electrical codes, including the Ontario Fire Code (OFC), Ontario Building Code (OBC), Canadian Electrical Code (CEC), and relevant CSA and NFPA standards, as well as all local Authority Having Jurisdiction (AHJ) requirements. We stay current with evolving regulations and code updates to help our clients maintain safe, compliant properties.',
  expertise: 'Our team of experts has the knowledge and skills necessary to tackle any project. From design to construction and everything in between, we have the expertise to ensure that your project is completed to your satisfaction.',
  quote: 'At Alphaco, we are committed to providing our customers with the highest level of service. We understand that each customer is unique and therefore, we strive to tailor our service to meet their individual needs.',
  codes: [
    { k: 'OFC', v: 'Ontario Fire Code' },
    { k: 'OBC', v: 'Ontario Building Code' },
    { k: 'CEC', v: 'Canadian Electrical Code' },
    { k: 'CSA', v: 'Relevant CSA standards' },
    { k: 'NFPA', v: 'Relevant NFPA standards' },
    { k: 'AHJ', v: 'Local Authority Having Jurisdiction requirements' },
  ],
  profile: [
    { t: 'Full service', b: 'At Alphaco, we offer 24/7 service to ensure you always have access to our fire protection solutions. Our fair competitive pricing reflects our commitment to quality. Each of our clearly identified and fully stocked vehicles is equipped with high-quality, reliable equipment from trusted brands you know.' },
    { t: 'Affiliated work', b: 'Alphaco is proud to be affiliated with the Canadian Fire Alarm Association (C.F.A.A.) and ESA (Electrical Safety Authority), reinforcing our commitment to fire protection and our promise to deliver 24/7 service.' },
    { t: 'An approach catered to you', b: 'We accommodate all clients, whether large or small, across each of our departments. Our in-house staff ensures that all work is completed efficiently, making Alphaco a highly resourceful contractor and consultant. We offer quality, professional service at substantial savings to our clients, all while providing a safe and manageable work environment.' },
    { t: 'Different divisions for different needs', b: 'We have multiple departments dedicated to providing 24/7 service, ensuring that clients can easily connect with a representative from each division, including our fire protection team.' },
  ],
}

/** "Full coverage of occupancy classes" from their Company Profile page. */
export const OCCUPANCIES = [
  'High and low-rise residential rental properties',
  'High and low-rise condominium properties',
  'Duplexes, triplexes and other small residential properties',
  'Health care centres and homes for the aged',
  'Commercial centres',
  'Industrial properties',
  'Financial institutions',
  'Retail centres and shopping malls',
  'Hotels and motels',
]

export const INTERESTS = ['Fire alarm', 'Sprinklers', 'Extinguishers, hoses and cabinets', 'Emergency lighting', 'Integration testing', 'Consulting and engineering', 'Electrical', 'Security and monitoring', 'Other']
