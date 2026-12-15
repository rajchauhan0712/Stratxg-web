export type MediaCategoryId =
  | 'recognition'
  | 'alliances'
  | 'events'
  | 'programs'

export type MediaFilterId = 'all' | MediaCategoryId

export type MediaAccent = 'brand' | 'accent' | 'brandSoft' | 'accentDark'

export type FeaturedItem = {
  id: string
  category: MediaCategoryId
  categoryLabel: string
  size: 'large' | 'small'
  datePlaceholder: string
  venuePlaceholder?: string
  headlinePlaceholder: string
  bodyPlaceholder: string
  imageHint: string
  imageSizeHint: string
  href?: string
}

export type NewsItem = {
  id: string
  category: MediaCategoryId
  categoryLabel: string
  date: string
  title: string
  body: string
}

export type NewsYear = {
  year: string
  items: NewsItem[]
}

export const media = {
  pageTitle: {
    eyebrow: 'Media & newsroom',
    title: 'News & highlights',
    subtitle:
      "Recognitions, alliances, events and programs from StratXG's work in business consulting and digital transformation.",
    background: '/images/bg/03.jpg',
  },

  featured: {
    eyebrow: 'Featured',
    title: 'Latest from StratXG',
    items: [
      {
        id: 'featured-1',
        category: 'events',
        categoryLabel: 'Events & Speaking',
        size: 'large',
        datePlaceholder: '[Date]',
        venuePlaceholder: '[City / Venue]',
        headlinePlaceholder:
          '[Headline: e.g. Somdev Singh speaks at (event name) on (topic)]',
        bodyPlaceholder:
          "[Two to three sentences: what the event was, StratXG's role (keynote, panel, partner, award), and the key message or outcome.]",
        imageHint: 'Featured event photo',
        imageSizeHint: '1600 × 900 px recommended',
        href: '#',
      },
      {
        id: 'featured-2',
        category: 'recognition',
        categoryLabel: 'Recognition',
        size: 'small',
        datePlaceholder: '[Date]',
        headlinePlaceholder: '[Headline: award or recognition received]',
        bodyPlaceholder: '[One sentence on who awarded it and why.]',
        imageHint: 'Award / recognition photo',
        imageSizeHint: '1600 × 700 px',
      },
      {
        id: 'featured-3',
        category: 'alliances',
        categoryLabel: 'Alliances & Ventures',
        size: 'small',
        datePlaceholder: '[Date]',
        headlinePlaceholder: '[Headline: new partnership, MoU or engagement]',
        bodyPlaceholder:
          '[One sentence on the partner and what the alliance delivers.]',
        imageHint: 'Alliance / engagement photo',
        imageSizeHint: '1600 × 700 px',
      },
    ] satisfies FeaturedItem[],
  },

  archive: {
    eyebrow: 'Newsroom archive',
    title: 'All news',
    filters: [
      { id: 'all' as const, label: 'All' },
      { id: 'recognition' as const, label: 'Recognition' },
      { id: 'alliances' as const, label: 'Alliances & Ventures' },
      { id: 'events' as const, label: 'Events & Speaking' },
      { id: 'programs' as const, label: 'Programs & Webinars' },
    ],
  },

  years: [
    {
      year: '2020',
      items: [
        {
          id: '2020-msme-manthan',
          category: 'events',
          categoryLabel: 'Events',
          date: '7 Nov 2020',
          title: 'Somdev Singh speaks at MSME Manthan 2020',
          body: "Our Managing Director joined procurement heads, investors and industry experts at CIMSME Karnataka's MSME Manthan, sharing insights on sales, HR and digital HR for MSMEs.",
        },
        {
          id: '2020-cssc',
          category: 'recognition',
          categoryLabel: 'Recognition',
          date: '15 Aug 2020',
          title: "StratXG Academy's Lean Six Sigma program accredited globally",
          body: "The Council for Six Sigma Certification (CSSC), USA, accredited StratXG Academy's Lean Six Sigma certification program.",
        },
        {
          id: '2020-silicon-india',
          category: 'recognition',
          categoryLabel: 'Recognition',
          date: '18 Jul 2020',
          title: 'Named a Top 10 L&D consultant in Mumbai',
          body: 'Silicon India recognised StratXG among the top 10 most promising learning and development consultants in Mumbai for 2020.',
        },
        {
          id: '2020-npc',
          category: 'alliances',
          categoryLabel: 'Alliances',
          date: '14 Jul 2020',
          title:
            'Empanelled by the National Productivity Council, Government of India',
          body: 'NPC empanelled StratXG as an implementation partner to help hospitals, healthcare facilities and laboratories adopt quality practices and prepare for QCI and NQAS certification.',
        },
        {
          id: '2020-getco',
          category: 'alliances',
          categoryLabel: 'Alliances',
          date: '5 Jul 2020',
          title: 'Strategic partnership with GETCO IT Services, Bangladesh',
          body: 'The partnership combines business and technology strategy, design thinking, solution development and change management to support client transformations.',
        },
        {
          id: '2020-relationship-webinar',
          category: 'programs',
          categoryLabel: 'Programs',
          date: '27 May 2020',
          title: 'Relationship Management webinar with LearningLab TISS',
          body: 'A practical webinar led by domain experts on building lasting client and stakeholder relationships, using live examples and tools.',
        },
        {
          id: '2020-jagroop',
          category: 'recognition',
          categoryLabel: 'Recognition',
          date: '27 Feb 2020',
          title: 'Jagroop Singh named Rising Star of the Year 2020',
          body: "StratXG's Chief Strategy & Transformation Officer received the award at the Chief Strategy Officer Summit & Awards 2020, Mumbai.",
        },
        {
          id: '2020-gutec',
          category: 'events',
          categoryLabel: 'Events',
          date: '12 Feb 2020',
          title: 'Keynote at GUTEC 2020 Oil & Gas Digital Transformation Summit',
          body: 'Somdev Singh delivered the keynote on digital transformation in oil and gas at GUTEC 2020, New Delhi.',
        },
        {
          id: '2020-biomedical',
          category: 'programs',
          categoryLabel: 'Programs',
          date: '21 Jan 2020',
          title: 'Biomedical waste awareness workshop and certification',
          body: 'A healthcare workshop run with Wockhardt Foundation and TISS Mumbai on safe biomedical waste management.',
        },
        {
          id: '2020-mexus',
          category: 'alliances',
          categoryLabel: 'Alliances',
          date: '10 Jan 2020',
          title: 'Engagement with Mexus Education for K-12 digital learning',
          body: 'StratXG signed a strategic engagement to deliver a school management system and K-12 digital learning content.',
        },
      ],
    },
    {
      year: '2019',
      items: [
        {
          id: '2019-iprepreneur',
          category: 'events',
          categoryLabel: 'Events',
          date: '22 Dec 2019',
          title: 'Knowledge partner at iPRENEUR 2019, TISS Mumbai',
          body: "StratXG served as knowledge partner at India's largest social entrepreneurship summit.",
        },
        {
          id: '2019-iotvity',
          category: 'alliances',
          categoryLabel: 'Ventures',
          date: '7 Nov 2019',
          title: 'Stake acquired in IOTvity Systems, Kolkata',
          body: "The IoT technology company builds agri-economy and smart-village water management solutions, strengthening StratXG's digital capability for government and rural programs.",
        },
        {
          id: '2019-planet-geo',
          category: 'alliances',
          categoryLabel: 'Alliances',
          date: '9 Jul 2019',
          title: 'Geospatial alliance with Planet Geo Technologies',
          body: 'A partnership bringing geospatial data and mapping to utilities, smart cities, renewable energy, education and healthcare, in line with the National Water Mission.',
        },
        {
          id: '2019-infiamp',
          category: 'alliances',
          categoryLabel: 'Alliances',
          date: '27 Jun 2019',
          title: 'Renewable energy collaboration with InfiAmp',
          body: 'A strategic partnership in EV and integrated solar street-lighting solutions to expand renewable energy use and cut carbon emissions.',
        },
        {
          id: '2019-aic-rntu',
          category: 'recognition',
          categoryLabel: 'Recognition',
          date: '25 Jun 2019',
          title: 'Co-incubated by AIC-RNTU and TISS, supported by NITI Aayog',
          body: 'Selected through a three-stage process for the incubation program of AIC-RNTU and the TISS Centre for Social Entrepreneurship, supported by the Atal Innovation Mission.',
        },
        {
          id: '2019-vikat',
          category: 'alliances',
          categoryLabel: 'Alliances',
          date: '20 Jun 2019',
          title: 'Long-term engagement with VIKAT Teleservices',
          body: "The engagement strengthens StratXG's smart-city consulting, technology integration and managed services for large infrastructure projects.",
        },
      ],
    },
  ] satisfies NewsYear[],

  press: {
    eyebrow: 'Press & speaking',
    title: 'Media enquiries',
    body: 'For interviews, speaking invitations, event partnerships or our company profile, get in touch with our team.',
    links: [
      {
        label: 'Email info@stratxg.com',
        href: 'mailto:info@stratxg.com?subject=Media%20enquiry',
      },
      {
        label: 'Invite StratXG to speak',
        to: '/contact',
      },
      {
        label: 'Download company profile (PDF)',
        href: '#',
      },
    ] as const satisfies ReadonlyArray<
      | { label: string; to: string; href?: never }
      | { label: string; href: string; to?: never }
    >,
  },
} as const

export const categoryAccent: Record<MediaCategoryId, MediaAccent> = {
  recognition: 'accent',
  alliances: 'brand',
  events: 'accentDark',
  programs: 'brandSoft',
}
