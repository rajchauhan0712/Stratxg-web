export type ClientsAccent = 'brand' | 'accent' | 'brandSoft' | 'accentDark'

export type PartnerFilterId = 'all' | 'data' | 'health' | 'fin' | 'iot' | 'energy'

export type ClientGroupId = 'mnc' | 'domestic'

export type ClientLogo = {
  name: string
  logo?: string
  /** Typographic stand-in when no logo file is available. */
  wordmark?: { text: string; sub: string }
}

export type ClientGroup = {
  id: ClientGroupId
  title: string
  subtitle: string
  statLabel: string
  items: readonly ClientLogo[]
}

const client = (name: string, slug: string): ClientLogo => ({
  name,
  logo: `/images/clients/wall/${slug}.webp`,
})

const clientGroups: readonly ClientGroup[] = [
  {
    id: 'mnc',
    title: 'MNCs',
    subtitle: 'Global & multinational',
    statLabel: 'MNC clients',
    items: [
      client('Omooma', 'omooma'),
      client('Continuum', 'continuum'),
      client('NCR', 'ncr'),
      client('Statkraft', 'statkraft'),
      client('FSS', 'fss'),
      client('Zoftware', 'zoftware'),
      client('GETCO Limited', 'getco-limited'),
      client('HDFC Bank', 'hdfc-bank'),
      client('KarCX', 'karcx'),
      client('AdipoLABs', 'adipolabs'),
      { name: 'GIZ India', wordmark: { text: 'GIZ', sub: 'India' } },
    ],
  },
  {
    id: 'domestic',
    title: 'Domestic',
    subtitle: 'Indian enterprises, PSUs & institutions',
    statLabel: 'Domestic clients',
    items: [
      client('Essel Group', 'essel-group'),
      client('Tata Projects', 'tata-projects'),
      client('Profectus Capital', 'profectus-capital'),
      client('AIIMS Bhopal', 'aiims-bhopal'),
      client('Payvider', 'payvider'),
      client('BSA India · IFF', 'bsa-india-iff'),
      client('Tata Institute of Social Sciences', 'tata-institute-of-social-sciences'),
      client('Indian Oil', 'indian-oil'),
      client('ONGC', 'ongc'),
      client('Essel Infra', 'essel-infra'),
      client('The Times Group', 'the-times-group'),
      client('MITCON', 'mitcon'),
      client('National Productivity Council', 'national-productivity-council'),
    ],
  },
]

export const clientsNew = {
  pageTitle: {
    eyebrow: 'Clients & Partners',
    title: 'Trusted across sectors, in India and worldwide',
    subtitle:
      'We earn trust one engagement at a time, and deliver with an ecosystem of institutional, technology and strategic partners who share our commitment to measurable results.',
    background: '/images/bg/03.jpg',
  },

  geo: ['India', 'Norway', 'South Korea', 'Bangladesh', 'United Kingdom', 'Nigeria'],

  wall: {
    eyebrow: 'Our clients',
    title: "Organisations we've worked with",
    lead: "From multinational technology, energy and development organisations to India's leading enterprises, public-sector undertakings and institutions.",
    sectorsLabel: 'Sectors served',
    sectors: ['Energy', 'BFSI', 'Tech', 'Healthcare', 'Infra', 'Public sector'],
    groups: clientGroups,
  },

  testimonials: {
    eyebrow: 'In their words',
    title: 'What our clients say',
    featured: {
      tag: 'BSafe.ai · Workforce safety',
      quote:
        "Thanks a lot for your superlative efforts. We wish to work with the entire team in future as well, and will soon release the scope extension. Thanks once again for delivering an excellent product, the BSafe application, achieving workers' participation in safety compliance.",
      name: 'Sudhir Naithani',
      role: 'Head of Safety, Statkraft',
      initials: 'SN',
      avatar: '/images/team/20.jpg',
    },
    items: [
      {
        tag: 'Process & certification',
        quote:
          'Thanks StratXG for recommending and helping us achieve international vegetarian certification. It really helped transform our process and helped us be selected for the Swiggy Hall of Fame 2019.',
        name: 'K. S. Krishnan',
        role: 'Founder, Uttarbhojan',
        initials: 'KK',
        avatar: '/images/team/19.jpg',
        accent: 'accent' as const,
      },
      {
        tag: 'Market strategy',
        quote:
          'Pleased to see the dedication and hard work of the StratXG team in market penetration strategy and sales for adipo REMISSION 1degree Hyperthermia, aligned to AdipoLABs\' vision: "Healthy life, humanity\'s biggest desire."',
        name: 'Mohamed Jinna',
        role: 'Chairman, AdipoLABs',
        initials: 'MJ',
        avatar: '/images/team/18.jpg',
        accent: 'brand' as const,
      },
    ],
  },

  institutional: {
    eyebrow: 'Institutional partners',
    title: 'Backed by leading institutions',
    lead: 'Our associations with government bodies, academic institutions and international business forums strengthen everything we deliver.',
    items: [
      {
        kicker: 'Government of India',
        name: 'National Productivity Council',
        body: 'Digital transformation and implementation partner, empanelled for capacity building in healthcare facilities, hospitals and laboratories.',
        logo: '/images/clients/npc.jpg',
      },
      {
        kicker: 'Knowledge partner',
        name: 'Tata Institute of Social Sciences',
        body: 'Knowledge partner for programs, webinars and social entrepreneurship initiatives, including iPRENEUR.',
        logo: '/images/clients/23.jpg',
      },
      {
        kicker: 'Incubation',
        name: 'AIC-RNTU & Atal Innovation Mission',
        body: 'Co-incubated by AIC-RNTU and the TISS Centre for Social Entrepreneurship, supported by NITI Aayog\'s Atal Innovation Mission.',
        logo: '/images/clients/22.jpg',
      },
      {
        kicker: 'Bangladesh',
        name: 'GETCO IT Services',
        body: 'A strategic partnership combining business and technology strategy, design thinking and change management for client transformations.',
        logo: '/images/clients/getco.jpg',
      },
      {
        kicker: 'UK–India',
        name: 'IBBF',
        body: 'An organisation strengthening UK–India trade and business relations, attracting investment and boosting SMEs.',
        logo: '/images/clients/42.jpg',
      },
      {
        kicker: 'Accreditation',
        name: 'Council for Six Sigma Certification',
        body: "Global accreditation body for StratXG Academy's Lean Six Sigma programs.",
      },
    ],
  },

  ecosystem: {
    eyebrow: 'Strategic partner ecosystem',
    title: 'Technology and industry partners',
    lead: 'We combine our consulting and delivery with specialist partners, so every client gets the best-fit solution, not a one-size-fits-all product.',
    filters: [
      { id: 'all' as const, label: 'All partners' },
      { id: 'data' as const, label: 'Digital, data & AI' },
      { id: 'health' as const, label: 'Healthcare' },
      { id: 'fin' as const, label: 'Fintech & fraud' },
      { id: 'iot' as const, label: 'GIS, IoT & smart infrastructure' },
      { id: 'energy' as const, label: 'Energy & advisory' },
    ],
    items: [
      {
        name: 'AVARK Healthcare Technologies',
        category: 'Hospital HMIS',
        track: 'health' as const,
        body: 'ARK HIMS, an AI-enabled hospital management and business intelligence platform connecting clinical, patient, pharmacy, finance and HR operations, with NABH KPI monitoring.',
        accent: 'accent' as const,
      },
      {
        name: 'Scanpoint Geomatics Limited',
        category: 'Enterprise GIS',
        track: 'iot' as const,
        body: 'IGiS, an integrated GIS and image processing platform across desktop, web, 3D and mobile, for safe city, policing and urban planning.',
        accent: 'accent' as const,
      },
      {
        name: 'Axieva',
        category: 'Fintech',
        track: 'fin' as const,
        logo: '/images/clients/05.png',
        body: 'Mobile, web and app solutions, with an integrated mobile money platform and fraud protection suite.',
        accent: 'brand' as const,
      },
      {
        name: 'mFilterIt',
        category: 'Fraud detection',
        track: 'fin' as const,
        logo: '/images/clients/10.png',
        body: 'A global fraud detection and prevention company offering neutral, platform-agnostic protection for brands and marketing.',
        accent: 'brand' as const,
      },
      {
        name: 'UNFYD',
        category: 'Digital CX',
        track: 'data' as const,
        logo: '/images/clients/11.png',
        body: 'UNFYD COMPASS helps startups, SMBs and enterprises run their digital ecosystem with ease and strengthen customer relationships.',
        accent: 'brandSoft' as const,
      },
      {
        name: 'BIRD',
        category: 'BI & analytics',
        track: 'data' as const,
        logo: '/images/clients/32.jpg',
        body: 'A full-stack BI and AI-driven big data analytics platform.',
        accent: 'brandSoft' as const,
      },
      {
        name: 'Perpetuuiti',
        category: 'Software products',
        track: 'data' as const,
        logo: '/images/clients/40.png',
        body: 'Enables digital transformation for companies by building future-ready software products.',
        accent: 'brandSoft' as const,
      },
      {
        name: 'Voice Snap',
        category: 'Communications',
        track: 'data' as const,
        logo: '/images/clients/37.png',
        body: 'Voice and messaging communication solutions for organisations.',
        accent: 'brandSoft' as const,
      },
      {
        name: 'DevAppSol',
        category: 'IoT',
        track: 'iot' as const,
        logo: '/images/clients/12.png',
        body: 'An IoT company working with LPWAN, BLE and AR, with installations across many verticals.',
        accent: 'accent' as const,
      },
      {
        name: 'VIKAT Teleservices',
        category: 'Smart cities',
        track: 'iot' as const,
        body: 'Smart city consulting, technology integration, IT and telecom infrastructure, and managed services.',
        accent: 'accent' as const,
      },
      {
        name: 'Planet Geo Technologies',
        category: 'Geospatial',
        track: 'iot' as const,
        body: 'Geospatial services for utilities, smart cities, renewable energy, education and healthcare.',
        accent: 'accent' as const,
      },
      {
        name: 'ASR Ventures',
        category: 'Advisory',
        track: 'energy' as const,
        logo: '/images/clients/asr-ventures.webp',
        body: 'Technology-agnostic, unbiased advisory with broad experience in technology and renewable energy.',
        accent: 'accentDark' as const,
      },
      {
        name: 'InfiAmp',
        category: 'Renewable energy',
        track: 'energy' as const,
        logo: '/images/clients/infiamp.jpg',
        body: 'EV and multi-directional integrated solar street lighting solutions.',
        accent: 'accentDark' as const,
      },
      {
        name: 'Crown Interactive',
        category: 'Business systems',
        track: 'data' as const,
        logo: '/images/clients/36.png',
        body: 'A technology software company providing business and process solutions to customers worldwide.',
        location: 'Nigeria',
        accent: 'brandSoft' as const,
      },
    ],
  },

  partnerWith: {
    eyebrow: 'Partner with us',
    title: 'Grow with StratXG',
    lead: "We're always looking for partners who can help our clients transform faster.",
    items: [
      {
        title: 'Technology partners',
        icon: 'technology' as const,
        body: 'Products and platforms that complement our solutions',
        accent: 'brandSoft' as const,
      },
      {
        title: 'Implementation partners',
        icon: 'implementation' as const,
        body: 'Delivery capacity and specialist skills',
        accent: 'brand' as const,
      },
      {
        title: 'Regional & channel partners',
        icon: 'channel' as const,
        body: 'Bring StratXG solutions to new markets',
        accent: 'accentDark' as const,
      },
      {
        title: 'Academic partners',
        icon: 'academic' as const,
        body: 'Joint programs, research and incubation',
        accent: 'accent' as const,
      },
    ],
  },

  cta: {
    title: "Let's build something that lasts",
    body: "Whether you're looking for a transformation partner or want to join our ecosystem, we'd like to hear from you.",
    primary: { label: 'Talk to us', to: '/contact' },
    secondary: { label: 'Become a partner', to: '/contact' },
  },
} as const
