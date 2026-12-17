export type ClientsAccent = 'brand' | 'accent' | 'brandSoft' | 'accentDark'

export type PartnerFilterId = 'all' | 'data' | 'fin' | 'iot' | 'energy'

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
    eyebrow: 'Selected clients',
    title: "Organisations we've worked with",
    lead: 'From national energy companies to global media houses and fast-growing digital ventures, our clients span every sector we serve.',
    items: [
      {
        name: 'Indian Oil Corporation',
        sector: 'Oil & gas',
        logo: '/images/clients/indian-oil.jpg',
        accent: 'brand' as const,
      },
      {
        name: 'Statkraft',
        sector: 'Renewable energy · Norway',
        accent: 'accent' as const,
      },
      {
        name: 'Bennett, Coleman & Co.',
        sector: 'Media · The Times Group',
        accent: 'brandSoft' as const,
      },
      {
        name: 'AdipoLabs',
        sector: 'Healthcare · South Korea',
        accent: 'brand' as const,
      },
      {
        name: 'Uttarbhojan',
        sector: 'Food & hospitality',
        accent: 'accentDark' as const,
      },
      {
        name: 'Mexus Education',
        sector: 'Education · K-12',
        accent: 'accent' as const,
      },
      {
        name: 'Omooma',
        sector: 'Digital product',
        accent: 'brandSoft' as const,
      },
      {
        name: 'KarCX',
        sector: 'Digital product',
        accent: 'brandSoft' as const,
      },
      {
        name: 'BoxxAPP',
        sector: 'Digital product',
        accent: 'brandSoft' as const,
      },
      {
        name: 'ConQuest',
        sector: 'Digital product',
        accent: 'brandSoft' as const,
      },
    ],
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
        accent: 'accent' as const,
      },
      {
        kicker: 'Knowledge partner',
        name: 'Tata Institute of Social Sciences',
        body: 'Knowledge partner for programs, webinars and social entrepreneurship initiatives, including iPRENEUR.',
        logo: '/images/clients/23.jpg',
        accent: 'brand' as const,
      },
      {
        kicker: 'Incubation',
        name: 'AIC-RNTU & Atal Innovation Mission',
        body: 'Co-incubated by AIC-RNTU and the TISS Centre for Social Entrepreneurship, supported by NITI Aayog\'s Atal Innovation Mission.',
        logo: '/images/clients/22.jpg',
        accent: 'accentDark' as const,
      },
      {
        kicker: 'Bangladesh',
        name: 'GETCO IT Services',
        body: 'A strategic partnership combining business and technology strategy, design thinking and change management for client transformations.',
        logo: '/images/clients/getco.jpg',
        accent: 'brandSoft' as const,
      },
      {
        kicker: 'UK–India',
        name: 'IBBF',
        body: 'An organisation strengthening UK–India trade and business relations, attracting investment and boosting SMEs.',
        logo: '/images/clients/42.jpg',
        accent: 'accent' as const,
      },
      {
        kicker: 'Accreditation',
        name: 'Council for Six Sigma Certification',
        body: "Global accreditation body for StratXG Academy's Lean Six Sigma programs.",
        accent: 'brand' as const,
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
      { id: 'fin' as const, label: 'Fintech & fraud' },
      { id: 'iot' as const, label: 'IoT & smart infrastructure' },
      { id: 'energy' as const, label: 'Energy & advisory' },
    ],
    items: [
      {
        name: 'Axieva',
        category: 'Fintech',
        track: 'fin' as const,
        body: 'Mobile, web and app solutions, with an integrated mobile money platform and fraud protection suite.',
        accent: 'brand' as const,
      },
      {
        name: 'mFilterIt',
        category: 'Fraud detection',
        track: 'fin' as const,
        body: 'A global fraud detection and prevention company offering neutral, platform-agnostic protection for brands and marketing.',
        accent: 'brand' as const,
      },
      {
        name: 'UNFYD',
        category: 'Digital CX',
        track: 'data' as const,
        body: 'UNFYD COMPASS helps startups, SMBs and enterprises run their digital ecosystem with ease and strengthen customer relationships.',
        accent: 'brandSoft' as const,
      },
      {
        name: 'BIRD',
        category: 'BI & analytics',
        track: 'data' as const,
        body: 'A full-stack BI and AI-driven big data analytics platform.',
        accent: 'brandSoft' as const,
      },
      {
        name: 'Perpetuuiti',
        category: 'Software products',
        track: 'data' as const,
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
        body: 'Products and platforms that complement our solutions',
        accent: 'brandSoft' as const,
      },
      {
        title: 'Implementation partners',
        body: 'Delivery capacity and specialist skills',
        accent: 'brand' as const,
      },
      {
        title: 'Regional & channel partners',
        body: 'Bring StratXG solutions to new markets',
        accent: 'accentDark' as const,
      },
      {
        title: 'Academic partners',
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
