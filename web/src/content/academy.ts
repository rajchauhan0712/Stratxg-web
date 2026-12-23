export type AcademyAccent = 'brand' | 'accent' | 'brandSoft' | 'accentDark'

export type AcademyFilterId = 'all' | 'ops' | 'digital' | 'lead' | 'safety'

export type AcademyProgramLink =
  | { kind: 'internal'; to: string }
  | { kind: 'external'; href: string }
  | { kind: 'legacy'; slug: string }

export const academy = {
  pageTitle: {
    eyebrow: 'StratXG Academy',
    title: 'Build the skills transformation demands',
    subtitle:
      'Practical, certified learning in Lean Six Sigma, project management, digital skills, leadership, and compliance and safety — taught by practitioners and grounded in real Indian industry work.',
    background: '/hero/hero-4.jpg',
  },

  ctas: {
    primary: { label: 'Explore programs', href: '#programs' },
    secondary: {
      label: 'Download Academy brochure',
      href: 'https://www.stratxg.com/images/StratXG%20Academy%20Profile.pdf',
    },
  },

  portals: [
    {
      eyebrow: 'For interns',
      title: 'Internship Portal',
      body: 'Log in to access your internship tasks, learning and progress.',
      label: 'Log in',
      href: 'https://internship.learnxg.com/login',
      icon: 'login' as const,
    },
    {
      eyebrow: 'For students & campuses',
      title: 'Campus to Corporate',
      body: 'Industry-readiness programs that prepare students for their first role.',
      label: 'Visit portal',
      href: 'https://campus-to-corporate.learnxg.com/',
      icon: 'graduation' as const,
    },
  ],

  trust: [
    { title: 'Globally accredited', detail: 'Lean Six Sigma by CSSC, USA' },
    { title: 'Top 10 L&D consultant', detail: 'Mumbai, Silicon India' },
    { title: 'Knowledge partner', detail: 'Tata Institute of Social Sciences' },
    { title: 'India & international', detail: 'Batches in India and Bangladesh' },
  ],

  ways: {
    eyebrow: 'Ways to learn',
    title: 'One academy, four ways to build capability',
    lead: 'A one-stop learning and development partner for digital capability and industry-specific skills, for individuals, teams and campuses.',
    items: [
      {
        title: 'Open programs',
        body: 'Public certification batches for working professionals, online and in classrooms.',
        accent: 'brand' as AcademyAccent,
        icon: 'user' as const,
      },
      {
        title: 'Corporate programs',
        body: 'Programs tailored to your teams, processes and goals, delivered on-site or virtually.',
        accent: 'accentDark' as AcademyAccent,
        icon: 'building' as const,
      },
      {
        title: 'Campus to Corporate',
        body: 'Industry-readiness programs that prepare students for their first role.',
        accent: 'accent' as AcademyAccent,
        icon: 'graduation' as const,
      },
      {
        title: 'Webinars & workshops',
        body: 'Short, focused sessions on current topics, run with expert partners.',
        accent: 'brandSoft' as AcademyAccent,
        icon: 'monitor' as const,
      },
    ],
  },

  catalogue: {
    eyebrow: 'Program catalogue',
    title: 'Find your program',
    filters: [
      { id: 'all' as const, label: 'All programs', accent: 'brand' as AcademyAccent },
      { id: 'ops' as const, label: 'Operations & quality', accent: 'brand' as AcademyAccent },
      { id: 'digital' as const, label: 'Digital & innovation', accent: 'accentDark' as AcademyAccent },
      { id: 'lead' as const, label: 'Growth & leadership', accent: 'accent' as AcademyAccent },
      { id: 'safety' as const, label: 'Compliance & safety', accent: 'brandSoft' as AcademyAccent },
    ],
  },

  programs: [
    {
      track: 'ops' as const,
      trackLabel: 'Operations & quality',
      title: 'Lean Six Sigma Yellow Belt',
      body: 'Core Lean and Six Sigma tools to take part in improvement projects.',
      badges: ['CSSC accredited', 'Certification'],
      accent: 'brand' as AcademyAccent,
      link: { kind: 'legacy', slug: 'leanYellowBelt' } as AcademyProgramLink,
      cta: 'View program',
    },
    {
      track: 'ops' as const,
      trackLabel: 'Operations & quality',
      title: 'Lean Six Sigma Green Belt',
      body: 'Lead DMAIC projects with statistical tools and real case studies.',
      badges: ['CSSC accredited', 'Certification'],
      accent: 'brand' as AcademyAccent,
      link: { kind: 'legacy', slug: 'leansixsigmagreen' } as AcademyProgramLink,
      cta: 'View program',
    },
    {
      track: 'ops' as const,
      trackLabel: 'Operations & quality',
      title: 'Project Management Fundamentals',
      body: 'A PMBOK-aligned program with Indian industry case studies.',
      badges: ['Certification', 'E-learning'],
      accent: 'brand' as AcademyAccent,
      link: { kind: 'internal', to: '/contact' } as AcademyProgramLink,
      cta: 'Enquire',
    },
    {
      track: 'ops' as const,
      trackLabel: 'Operations & quality',
      title: 'Fundamentals of Industrial Projects & Tools',
      body: 'Planning, scheduling and control tools for industrial projects.',
      badges: ['Certification'],
      accent: 'brand' as AcademyAccent,
      link: { kind: 'legacy', slug: 'projectmng' } as AcademyProgramLink,
      cta: 'View program',
    },
    {
      track: 'ops' as const,
      trackLabel: 'Operations & quality',
      title: 'Agile & Continuous Improvement',
      body: 'Agile ways of working and a continuous improvement mindset for teams.',
      badges: ['Workshop'],
      accent: 'brand' as AcademyAccent,
      link: { kind: 'internal', to: '/contact' } as AcademyProgramLink,
      cta: 'Enquire',
    },
    {
      track: 'digital' as const,
      trackLabel: 'Digital & innovation',
      title: 'Data Science & Analytics Expert',
      body: 'From data handling to analytics and insight, with hands-on tools.',
      badges: ['Certification'],
      accent: 'accentDark' as AcademyAccent,
      link: { kind: 'legacy', slug: 'data_science' } as AcademyProgramLink,
      cta: 'View program',
    },
    {
      track: 'digital' as const,
      trackLabel: 'Digital & innovation',
      title: 'Advanced MS Excel',
      body: 'Formulas, pivots, dashboards and automation for everyday analysis.',
      badges: ['Workshop', 'Certificate'],
      accent: 'accentDark' as AcademyAccent,
      link: { kind: 'legacy', slug: 'advance_training' } as AcademyProgramLink,
      cta: 'View program',
    },
    {
      track: 'digital' as const,
      trackLabel: 'Digital & innovation',
      title: 'Design Thinking',
      body: 'Human-centred problem solving and structured innovation methods.',
      badges: ['Workshop', 'E-learning'],
      accent: 'accentDark' as AcademyAccent,
      link: { kind: 'internal', to: '/contact' } as AcademyProgramLink,
      cta: 'Enquire',
    },
    {
      track: 'digital' as const,
      trackLabel: 'Digital & innovation',
      title: 'Digital Business & Emerging Technologies',
      body: 'Digital business models, digital marketing, and AI and other emerging tech.',
      badges: ['Workshop'],
      accent: 'accentDark' as AcademyAccent,
      link: { kind: 'internal', to: '/contact' } as AcademyProgramLink,
      cta: 'Enquire',
    },
    {
      track: 'lead' as const,
      trackLabel: 'Growth & leadership',
      title: 'Emotional Intelligence',
      body: 'Self-awareness, empathy and influence for stronger working relationships.',
      badges: ['Workshop'],
      accent: 'accent' as AcademyAccent,
      link: { kind: 'legacy', slug: 'emotionalIntl' } as AcademyProgramLink,
      cta: 'View program',
    },
    {
      track: 'lead' as const,
      trackLabel: 'Growth & leadership',
      title: 'Relationship Management',
      body: 'Build lasting client and stakeholder partnerships. Developed with LearningLab TISS.',
      badges: ['Workshop', 'Webinar'],
      accent: 'accent' as AcademyAccent,
      link: { kind: 'legacy', slug: 'relationmgt' } as AcademyProgramLink,
      cta: 'View program',
    },
    {
      track: 'lead' as const,
      trackLabel: 'Growth & leadership',
      title: 'Digital HR',
      body: 'Modern HR practices, HR technology and people analytics.',
      badges: ['Certification'],
      accent: 'accent' as AcademyAccent,
      link: { kind: 'legacy', slug: 'hrexpert' } as AcademyProgramLink,
      cta: 'View program',
    },
    {
      track: 'lead' as const,
      trackLabel: 'Growth & leadership',
      title: 'Leadership & Organisational Culture',
      body: 'Leading change, creative thinking and building high-performing teams.',
      badges: ['Corporate program'],
      accent: 'accent' as AcademyAccent,
      link: { kind: 'internal', to: '/contact' } as AcademyProgramLink,
      cta: 'Enquire',
    },
    {
      track: 'safety' as const,
      trackLabel: 'Compliance & safety',
      title: 'Biomedical Waste Management',
      body: 'Awareness and certification on safe segregation, handling and disposal.',
      badges: ['Certification'],
      accent: 'brandSoft' as AcademyAccent,
      link: { kind: 'internal', to: '/contact' } as AcademyProgramLink,
      cta: 'Enquire',
    },
    {
      track: 'safety' as const,
      trackLabel: 'Compliance & safety',
      title: 'Infection Prevention (Nosocomial)',
      body: 'Practical training to reduce hospital-acquired infections.',
      badges: ['Workshop'],
      accent: 'brandSoft' as AcademyAccent,
      link: { kind: 'legacy', slug: 'nosocomial' } as AcademyProgramLink,
      cta: 'View program',
    },
    {
      track: 'safety' as const,
      trackLabel: 'Compliance & safety',
      title: 'EHS & High-Risk Work Safety',
      body: 'Confined space, permit-to-work, LOTO and work-at-height training.',
      badges: ['Certification', 'On-site'],
      accent: 'brandSoft' as AcademyAccent,
      link: { kind: 'legacy', slug: 'ehs' } as AcademyProgramLink,
      cta: 'View program',
    },
    {
      track: 'safety' as const,
      trackLabel: 'Compliance & safety',
      title: 'ESG & Sustainability',
      body: 'ESG fundamentals, reporting and sustainable business practices.',
      badges: ['E-learning'],
      accent: 'brandSoft' as AcademyAccent,
      link: { kind: 'internal', to: '/contact' } as AcademyProgramLink,
      cta: 'Enquire',
    },
    {
      track: 'safety' as const,
      trackLabel: 'Compliance & safety',
      title: 'Workplace Compliance (PoSH)',
      body: 'Prevention of sexual harassment awareness for employees and committees.',
      badges: ['E-learning'],
      accent: 'brandSoft' as AcademyAccent,
      link: { kind: 'internal', to: '/contact' } as AcademyProgramLink,
      cta: 'Enquire',
    },
    {
      track: 'safety' as const,
      trackLabel: 'Compliance & safety',
      title: 'Pharma Quality & GMP',
      body: 'Failure investigation and RCA, audit readiness and equipment cleaning.',
      badges: ['E-learning'],
      accent: 'brandSoft' as AcademyAccent,
      link: { kind: 'internal', to: '/contact' } as AcademyProgramLink,
      cta: 'Enquire',
    },
  ],

  model: {
    eyebrow: 'How you learn',
    title: 'Practical learning, grounded in real work',
    lead: 'Every program connects what you learn to what you do. Learners apply the methods to real projects in healthcare, water, energy, infrastructure and organisational operations.',
    steps: [
      {
        num: '01',
        title: 'Learn',
        body: 'Clear concepts and frameworks from industry practitioners.',
        accent: 'accent' as AcademyAccent,
      },
      {
        num: '02',
        title: 'Practise',
        body: 'Indian industry case studies, exercises and simulations.',
        accent: 'accentDark' as AcademyAccent,
      },
      {
        num: '03',
        title: 'Apply',
        body: 'Use the methods on a real project at your workplace.',
        accent: 'brandSoft' as AcademyAccent,
      },
      {
        num: '04',
        title: 'Certify',
        body: 'Assessments and a certificate that recognises your skills.',
        accent: 'brand' as AcademyAccent,
      },
    ],
    formats: [
      'Live virtual',
      'Classroom',
      'Self-paced e-learning',
      'On-site corporate',
      'Blended',
    ],
  },

  platform: {
    eyebrow: 'Our learning platform',
    title: 'Learn anywhere on LearnXG',
    lead: "Our self-paced and blended programs run on LearnXG, StratXG's own learning platform, so you can learn between shifts, on any device.",
    features: [
      { title: 'Mobile-ready', detail: 'Phone, tablet or laptop' },
      { title: 'Track your progress', detail: 'Resume where you left off' },
      { title: 'Online assessments', detail: 'Quizzes and final exams' },
      { title: 'Digital certificates', detail: 'Issued on completion' },
    ],
    link: { label: 'Visit learnxg.com', href: 'https://learnxg.com' },
  },

  credentials: {
    eyebrow: 'Credentials',
    title: 'Recognised learning',
    items: [
      {
        mark: '★',
        title: 'Global accreditation',
        detail:
          'Lean Six Sigma programs accredited by The Council for Six Sigma Certification, USA',
        accent: 'accent' as AcademyAccent,
      },
      {
        mark: '10',
        title: 'Top 10 L&D consultant in Mumbai',
        detail: 'Recognised by Silicon India',
        accent: 'brand' as AcademyAccent,
      },
      {
        mark: 'TISS',
        title: 'Knowledge partner',
        detail: 'Programs and webinars with the Tata Institute of Social Sciences',
        accent: 'accentDark' as AcademyAccent,
      },
      {
        mark: 'NPC',
        title: 'Capacity-building partner',
        detail: 'Empanelled by the National Productivity Council, Govt. of India',
        accent: 'brandSoft' as AcademyAccent,
      },
    ],
  },

  batches: {
    eyebrow: 'Upcoming batches',
    title: 'Join the next cohort',
    note: 'Dates are confirmed closer to each intake. Enquire to join the waitlist.',
    rows: [
      {
        program: 'Lean Six Sigma Green Belt',
        start: 'Coming soon',
        format: 'Live virtual',
        duration: '5 modules',
      },
      {
        program: 'Lean Six Sigma Yellow Belt',
        start: 'Coming soon',
        format: 'Classroom',
        duration: '2 days',
      },
      {
        program: 'Data Science & Analytics',
        start: 'Coming soon',
        format: 'Blended',
        duration: 'Self-paced + live',
      },
    ],
  },

  audiences: [
    {
      eyebrow: 'For organisations',
      title: 'Train your teams',
      body: "Tell us about your teams and goals. We'll design a program around your processes and measure the impact.",
      action: {
        kind: 'internal' as const,
        label: 'Plan a corporate program',
        to: '/contact',
      },
    },
    {
      eyebrow: 'For campuses & students',
      title: 'Campus to Corporate',
      body: 'Industry-readiness programs that bridge the gap between campus learning and workplace expectations.',
      action: {
        kind: 'external' as const,
        label: 'Download brochure',
        href: 'https://www.stratxg.com/images/Campus-To-Corporate%201.0.pdf',
      },
    },
  ],
} as const
