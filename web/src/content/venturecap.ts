export type VentureAccent = 'brand' | 'accent' | 'brandSoft' | 'accentDark'

export const venturecap = {
  pageTitle: {
    eyebrow: 'StratXG VentureCap',
    title: 'From idea to scale, with less waste and more resilience',
    subtitle:
      'Growth through emergent strategy and frugal innovation. We help startups and growing businesses get past growth barriers and build companies that are profitable, compliant and ready to scale.',
    background: '/images/bg/venturecap.jpg',
  },

  stages: [
    { label: 'Ideate', detail: 'Shape the opportunity' },
    { label: 'Validate', detail: 'Prove the model' },
    { label: 'Build', detail: 'Product and operations' },
    { label: 'Raise', detail: 'Become investor-ready' },
    { label: 'Scale', detail: 'Grow sustainably' },
  ],

  who: {
    eyebrow: "Who it's for",
    title: 'For founders and growing organisations',
    lead: "Whether you're turning an idea into a company or taking an established business to its next stage, VentureCap gives you a senior partner for the decisions that shape your future.",
    items: [
      {
        title: 'Early-stage startups',
        body: 'Founders shaping the business model, building the first product and preparing to raise.',
        accent: 'accent' as const,
      },
      {
        title: 'Growing SMEs & MSMEs',
        body: 'Businesses ready to formalise, digitise and expand into new markets.',
        accent: 'brand' as const,
      },
      {
        title: 'Family & promoter-led firms',
        body: 'Established companies launching new ventures or professionalising governance.',
        accent: 'brandSoft' as const,
      },
      {
        title: 'Corporate innovation teams',
        body: 'Teams building new products, spin-offs or digital businesses inside larger organisations.',
        accent: 'accentDark' as const,
      },
    ],
  },

  barriers: {
    eyebrow: 'Growth barriers',
    title: 'The obstacles we help you overcome',
    lead: "Most ventures don't fail for lack of ideas. They stall on a few predictable barriers.",
    items: [
      {
        barrier: 'Financial constraints',
        barrierBody:
          'Limited runway, unclear unit economics and difficulty raising capital.',
        help: 'Capital discipline',
        helpBody:
          'Business modelling, cost-efficient execution and funding readiness.',
      },
      {
        barrier: 'Shifting focus',
        barrierBody:
          'Too many priorities, frequent pivots and teams pulling in different directions.',
        help: 'Strategic clarity',
        helpBody:
          'Clear priorities, measurable milestones and regular strategy reviews.',
      },
      {
        barrier: 'Unrelated diversification',
        barrierBody:
          'Expanding into areas that dilute strengths and stretch resources.',
        help: 'Focused growth',
        helpBody:
          'Adjacency mapping, so you grow where your strengths give you an edge.',
      },
      {
        barrier: 'Changing regulations',
        barrierBody:
          'New compliance requirements that slow growth or create risk.',
        help: 'Compliance by design',
        helpBody:
          'Governance, compliance and quality systems built in from the start.',
      },
    ],
  },

  philosophy: {
    eyebrow: 'Our philosophy',
    title: 'Two ideas that guide every engagement',
    items: [
      {
        kicker: '01',
        title: 'Emergent strategy',
        body: 'In a fast-moving market, the best strategy is shaped by what you learn, not fixed on day one. We help you set a clear direction, then adapt it quickly using real customer and market evidence.',
        points: [
          'Test assumptions early and cheaply',
          'Learn from customers, not just plans',
          'Change course with confidence, not panic',
        ],
        accent: 'accent' as const,
      },
      {
        kicker: '02',
        title: 'Frugal innovation',
        body: 'Doing more with less. We find the simplest, most cost-effective way to create value, so every rupee of capital and every hour of effort counts.',
        points: [
          'Minimum viable products before big builds',
          'Lean processes from the start',
          'Shared platforms and partners instead of building everything',
        ],
        accent: 'accentDark' as const,
      },
    ],
  },

  services: {
    eyebrow: 'Integrated knowledge services',
    title: 'Everything a growing venture needs, in one place',
    lead: 'Our services cover business modelling, funding requirements, compliance, scalability and sustainable growth, helping organisations stay profitable and relevant.',
    items: [
      {
        title: 'Business modelling',
        body: 'Design a model that works on paper and in the market.',
        icon: 'grid' as const,
        points: [
          'Value proposition and revenue model',
          'Unit economics and pricing',
          'Financial projections',
        ],
        accent: 'brandSoft' as const,
      },
      {
        title: 'Funding readiness',
        body: 'Be ready when the right investor or lender comes along.',
        icon: 'funding' as const,
        points: [
          'Funding requirements and use of funds',
          'Pitch deck and investment story',
          'Due diligence preparation',
        ],
        accent: 'accent' as const,
      },
      {
        title: 'Compliance & governance',
        body: 'Grow without regulatory surprises.',
        icon: 'shield' as const,
        points: [
          'Regulatory and compliance roadmap',
          'Board and governance practices',
          'Quality and ISO systems',
        ],
        accent: 'brand' as const,
      },
      {
        title: 'Scalability',
        body: 'Build operations, technology and teams that grow with you.',
        icon: 'scale' as const,
        points: [
          'Lean, scalable processes',
          'Technology and digital platforms',
          'Organisation design and hiring plans',
        ],
        accent: 'accentDark' as const,
      },
      {
        title: 'Sustainable growth',
        body: 'Grow profitably and responsibly over the long term.',
        icon: 'leaf' as const,
        points: [
          'Growth strategy and market entry',
          'ESG and sustainability practices',
          'Performance dashboards',
        ],
        accent: 'brandSoft' as const,
      },
      {
        title: 'Digital build',
        body: 'Turn the plan into a product with StratXG Digital.',
        icon: 'digital' as const,
        points: [
          'MVPs, apps and web platforms',
          'UI/UX and product management',
          'Application management as you scale',
        ],
        accent: 'accent' as const,
      },
    ],
  },

  journey: {
    eyebrow: 'The venture journey',
    title: 'Support at every stage',
    items: [
      {
        title: 'Ideate',
        body: 'Opportunity, customer and problem definition',
        accent: 'brandSoft' as const,
      },
      {
        title: 'Validate',
        body: 'Business model, pilots and early customers',
        accent: 'accentDark' as const,
      },
      {
        title: 'Build',
        body: 'MVP, processes, team and compliance',
        accent: 'accent' as const,
      },
      {
        title: 'Raise',
        body: 'Funding readiness and investor conversations',
        accent: 'brand' as const,
      },
      {
        title: 'Scale',
        body: 'New markets, systems and governance',
        accent: 'brandSoft' as const,
      },
    ],
  },

  network: {
    eyebrow: 'Expert network',
    title: 'Access to specialists across every discipline',
    lead: 'Connect with thought leaders and specialists from industry, finance, law, execution, quality and digital transformation, through our team and advisory council.',
    items: [
      {
        title: 'Industry',
        body: 'Sector veterans',
        icon: 'industry' as const,
        accent: 'brandSoft' as const,
      },
      {
        title: 'Finance',
        body: 'Banking and funding',
        icon: 'funding' as const,
        accent: 'accent' as const,
      },
      {
        title: 'Legal',
        body: 'Structuring and contracts',
        icon: 'legal' as const,
        accent: 'brand' as const,
      },
      {
        title: 'Execution',
        body: 'Program management',
        icon: 'execution' as const,
        accent: 'accentDark' as const,
      },
      {
        title: 'Quality',
        body: 'Lean Six Sigma and ISO',
        icon: 'quality' as const,
        accent: 'brandSoft' as const,
      },
      {
        title: 'Digital',
        body: 'Technology and product',
        icon: 'digital' as const,
        accent: 'brand' as const,
      },
    ],
  },

  proof: {
    eyebrow: "We've walked the path",
    title: "Built by people who've built ventures",
    lead: 'StratXG was itself incubated, has invested in a technology venture and has built alliances across sectors. We know the founder\'s journey from the inside.',
    items: [
      {
        kicker: 'Incubation',
        title: 'Co-incubated at AIC-RNTU & TISS',
        body: "Selected through a three-stage process, supported by NITI Aayog's Atal Innovation Mission.",
        accent: 'accent' as const,
      },
      {
        kicker: 'Venture investment',
        title: 'Stake in IOTvity Systems',
        body: 'Backing an IoT company building agri-economy and smart-village solutions.',
        accent: 'accentDark' as const,
      },
      {
        kicker: 'Experience',
        title: 'Two decades of transformation',
        body: 'Leadership experience in strategy, operations and program management across sectors.',
        accent: 'brand' as const,
      },
    ],
  },

  models: {
    eyebrow: 'Ways to work with us',
    title: 'Choose the support that fits your stage',
    items: [
      {
        kicker: 'Start here',
        title: 'Growth diagnostic',
        body: 'A focused review of your model, market, operations and funding needs.',
        points: [
          'Business model and economics review',
          'Key growth barriers identified',
          'Prioritised 90-day action plan',
        ],
        cta: 'Request a diagnostic',
        accent: 'brandSoft' as const,
        featured: false,
      },
      {
        kicker: 'Ongoing partner',
        title: 'Venture advisory',
        body: 'An ongoing strategic partner for founders and leadership teams.',
        points: [
          'Regular strategy and review sessions',
          'Funding readiness support',
          'Access to our expert network',
        ],
        cta: 'Talk to us',
        accent: 'accent' as const,
        featured: true,
      },
      {
        kicker: 'Build & scale',
        title: 'Build partnership',
        body: 'Strategy plus delivery: we help you build the product and systems.',
        points: [
          'MVP and platform development',
          'Processes, compliance and quality',
          'Team training through StratXG Academy',
        ],
        cta: 'Discuss a build',
        accent: 'accentDark' as const,
        featured: false,
      },
    ],
  },

  apply: {
    title: 'One step closer to your next stage of growth',
    body: "Tell us about your venture. We'll review it and come back with a clear next step.",
    primary: { label: 'Talk to StratXG', to: '/contact' },
    secondary: {
      label: 'Email us',
      href: 'mailto:info@stratxg.com?subject=VentureCap%20growth%20diagnostic',
    },
    steps: [
      'What your business does, and its stage',
      'Your biggest growth challenge today',
      'Your pitch deck or business plan, if you have one',
      'What you want to achieve in the next 12 months',
    ],
    disclaimer:
      'StratXG VentureCap provides strategic advisory and readiness support. It does not guarantee funding, and it is not an offer of investment or investment advice.',
  },
} as const

export const venturecapOld = {
  pageTitle: {
    title: 'StratXG Venture Capitalist',
    subtitle: 'Achieving growth through emergent strategy and frugal innovation',
    background: '/images/bg/venturecap.jpg',
  },
  intro: [
    {
      image: '/images/venturecap/startup.jpg',
      imageFirst: true,
      body: 'Since 90% of startups fail in the 1st years because of the Financial constraints, Change in focus, Multi focus stategy, Unrelated diversification, Management pillar shifting, Political environment and Legal and Regulatory compliance',
    },
    {
      image: '/images/venturecap/growth-note.png',
      imageFirst: false,
      body: 'We at stratXG Venture Capitalist help these startup, non compliant organization to reinvograte through business modelling, fund requirments, legal support, Knowledge services, scalability, sustainable growth, profitable, relevant and remain ahead of the curve',
    },
    {
      image: '/images/venturecap/growth.jpg',
      imageFirst: true,
      body: 'Contact our Thought leaders, Industry expert, Finance expert, Fund manager, Legal expert, Execution expert, Quality expert, Digital expert under one roof for integrated Knowledge services to transform your business from non compliant to profitable venture',
    },
  ],
  closing: [
    'We are here to see you amongst the successful leading organization',
    'You are one step away from your journey of success, reach us at',
  ],
} as const
