export type IndustryAccent = 'brand' | 'accent' | 'brandSoft' | 'accentDark'

export type IndustryLink =
  | { kind: 'internal'; to: string }
  | { kind: 'legacy'; slug: string }

export const industriesPage = {
  pageTitle: {
    eyebrow: 'Industries',
    title: 'Industries we transform',
    subtitle:
      'We combine sector know-how with consulting and digital delivery to solve the problems that matter most in each industry we serve.',
    background: '/images/bg/03.jpg',
  },

  approach: {
    eyebrow: 'Our approach',
    title: 'One method, tailored to every sector',
    lead: 'Every industry has its own regulations, economics and ways of working. Our approach stays the same: understand the business first, then bring in technology where it creates measurable value.',
    steps: [
      {
        label: '01 · Diagnose',
        title: 'Understand the business',
        body: 'Map processes, costs, risks and revenue leakages against sector benchmarks.',
        accent: 'brand' as const,
      },
      {
        label: '02 · Design',
        title: 'Shape the change',
        body: 'Redesign the operating model, governance and processes, with a clear business case.',
        accent: 'accent' as const,
      },
      {
        label: '03 · Digitise',
        title: 'Build the systems',
        body: 'Deploy our platforms or custom solutions using AI, IoT, analytics and automation.',
        accent: 'brandSoft' as const,
      },
      {
        label: '04 · Deliver',
        title: 'Sustain the results',
        body: 'Program governance, training and continual improvement until the benefits are realised.',
        accent: 'accentDark' as const,
      },
    ],
  },

  sectors: {
    eyebrow: 'Sector expertise',
    title: 'Where we create impact',
  },

  industries: [
    {
      id: 'infra',
      tag: 'Infrastructure & EPC',
      title: 'From project bidding to project completion',
      summary:
        'Large capital projects lose value through delays, cost overruns and scattered information. We help owners, EPC contractors and PMCs run projects with control and visibility.',
      help: [
        'Project management consulting and Digital PMO setup',
        'Earned-value tracking, command-centre monitoring and stakeholder reporting',
        'Digital procurement, document management and site safety',
      ],
      chips: ['Digital PMO', 'BSafe.ai', 'Document Management'],
      cta: { label: 'Explore Infrastructure & EPC', link: { kind: 'internal', to: '/industries/infra' } },
      accent: 'brand' as IndustryAccent,
    },
    {
      id: 'energy',
      tag: 'Energy, Oil & Gas, Renewables',
      title: 'Safer, cleaner and compliance-ready operations',
      summary:
        'Energy companies face rising safety expectations, decarbonisation targets and carbon-border rules. We help them operate safely and report with confidence.',
      help: [
        'EHS transformation, permit-to-work and incident management',
        'ESG, GHG and CBAM readiness and reporting',
        'Battery and asset lifecycle intelligence for renewables and e-mobility',
      ],
      chips: ['BSafe.ai', 'ESG & CBAM Intelligence', 'VoltCore'],
      cta: { label: 'Explore Energy & Renewables', link: { kind: 'internal', to: '/industries/renewables' } },
      accent: 'accent' as IndustryAccent,
    },
    {
      id: 'utility',
      tag: 'Utilities: Water, Power & Gas',
      title: 'Stopping revenue leakage, improving customer service',
      summary:
        'Utilities need to collect what they bill and serve customers better while ageing networks get harder to run. We modernise the order-to-cash cycle and field operations.',
      help: [
        'Revenue cycle management and revenue assurance',
        'Customer care, commercial and O&M process digitisation',
        'Energy management and field-force automation',
      ],
      chips: ['Revenue Assurance', 'Field Force Automation', 'Analytics'],
      cta: { label: 'Explore Utilities', link: { kind: 'internal', to: '/industries/utilities' } },
      accent: 'brandSoft' as IndustryAccent,
    },
    {
      id: 'smartcity',
      tag: 'Smart Cities & Urban Services',
      title: 'Cities that see, respond and recover more',
      summary:
        'Urban bodies must deliver safer, cleaner services with limited budgets. We bring connected, data-driven solutions to city operations and waste management.',
      help: [
        'AI and IoT-based surveillance, traffic, parking and emergency alerts',
        'Integrated command centres and smart grid utilities',
        'Municipal solid waste and waste-to-energy consulting',
      ],
      chips: ['Command Centre', 'AI Video Analytics', 'Waste-to-Energy'],
      cta: { label: 'Explore Smart Cities', link: { kind: 'internal', to: '/industries/smartcity' } },
      accent: 'accentDark' as IndustryAccent,
    },
    {
      id: 'manufacturing',
      tag: 'Manufacturing & Industrial',
      title: 'Zero defects, zero harm, lower cost',
      summary:
        'Manufacturers compete on quality, cost and safety. We combine operational excellence with digital tools on the shop floor.',
      help: [
        'Lean Six Sigma, quality circles and ISO management systems',
        'Industrial safety, including confined-space and high-risk work',
        'ERP and production tracking, including textile and apparel',
      ],
      chips: ['CirclX', 'BSafe.ai', 'Audit.ai', 'Textile ERP'],
      cta: { label: 'Explore Manufacturing', link: { kind: 'internal', to: '/industries/manufacturing' } },
      accent: 'brand' as IndustryAccent,
    },
    {
      id: 'healthcare',
      tag: 'Healthcare',
      title: 'Better patient care, efficient hospitals',
      summary:
        'Hospitals and fertility chains need to improve patient experience while controlling costs and revenue leakage. We help them run as connected, paperless organisations.',
      help: [
        'Hospital operations, billing and revenue-cycle improvement',
        'Patient apps, portals and digital front doors',
        'Quality accreditation readiness, clinical training and infection control',
      ],
      chips: ['Hospital Management System', 'Patient Apps', 'LearnXG'],
      cta: { label: 'Explore Healthcare', link: { kind: 'internal', to: '/industries/healthcare' } },
      accent: 'accent' as IndustryAccent,
    },
    {
      id: 'bfsi',
      tag: 'Insurance & Financial Services',
      title: 'Faster operations, tighter compliance',
      summary:
        'Insurers and financial firms need faster service and stronger controls. We streamline core operations and shared services, and build in compliance.',
      help: [
        'Point-of-sale, claims, renewals and settlement processes',
        'Shared services across HR, finance, supply chain and IT',
        'Revenue assurance, internal audit, risk and compliance',
      ],
      chips: ['Process Automation', 'Audit.ai', 'Digital Payments'],
      cta: { label: 'Explore Insurance & Financial Services', link: { kind: 'internal', to: '/industries/bfsi' } },
      accent: 'brandSoft' as IndustryAccent,
    },
    {
      id: 'education',
      tag: 'Education & Learning',
      title: 'Learning that engages and scales',
      summary:
        'Institutions and corporate L&D teams need learning that people complete and apply. We design content, platforms and academies that do that.',
      help: [
        'Custom e-learning, mobile courses and K-12 digital content',
        'LMS, learning apps and assessment systems',
        'Explainer videos, translation and localisation',
      ],
      chips: ['LearnXG', 'SCORM Content', 'Digital Academies'],
      cta: { label: 'Explore Education & Learning', link: { kind: 'internal', to: '/industries/education' } },
      accent: 'accentDark' as IndustryAccent,
    },
  ],

  jumpLinks: [
    { href: '#infra', label: 'Infrastructure & EPC' },
    { href: '#energy', label: 'Energy & Oil and Gas' },
    { href: '#utility', label: 'Utilities' },
    { href: '#smartcity', label: 'Smart Cities' },
    { href: '#manufacturing', label: 'Manufacturing' },
    { href: '#healthcare', label: 'Healthcare' },
    { href: '#bfsi', label: 'Insurance & Financial Services' },
    { href: '#education', label: 'Education & Learning' },
  ],

  tech: {
    eyebrow: 'Across every industry',
    title: 'Technology we bring to every sector',
    lead: 'Our in-house technology teams apply the right tools to each problem, and modernise legacy systems to reduce IT complexity.',
    practices: [
      {
        tag: 'Cross-industry practice',
        title: 'Technology & digital transformation',
        body: 'IT assessments, AI, cloud and application modernisation, from roadmap to application management.',
        to: '/technology',
      },
      {
        tag: 'Cross-industry practice',
        title: 'EHS & industrial safety',
        body: 'EHS consulting, the BSafe.ai platform and training for high-risk work, wherever people work through contractors.',
        to: '/industries/ehs',
      },
    ],
    items: [
      'Artificial Intelligence & ML',
      'Internet of Things',
      'Advanced Analytics & Big Data',
      'Robotic Process Automation',
      'Blockchain',
      'Cloud-Native Development',
      'Mobile & Web Platforms',
      'ERP Enablement',
      'Legacy Modernisation',
      'Cyber Security',
    ],
  },

  cta: {
    title: "Don't see your industry?",
    body: "Our methods work wherever operations, quality, safety and technology meet. Tell us about your challenge and we'll put together the right team.",
    primary: { label: 'Talk to us', to: '/contact' },
  },
} as const

/** @deprecated Prefer industriesPage.industries — kept for any older imports. */
export const industries = industriesPage.industries.map((item) => ({
  slug: item.id,
  title: item.title,
  navLabel: item.tag,
  summary: item.summary,
}))
