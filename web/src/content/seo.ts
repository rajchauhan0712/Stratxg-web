import { site } from './site'

const origin = import.meta.env.VITE_SITE_URL || 'https://www.stratxg.com'

export const siteOrigin = String(origin).replace(/\/$/, '')

export const defaultSeo = {
  siteName: site.name,
  title: `${site.name} | Strategy · Transformation · Growth`,
  description:
    'StratXG Consulting — strategy, digital transformation, and growth advisory across healthcare, infrastructure, edutainment, renewable energy, and more.',
  ogImage: `${siteOrigin}/hero/hero-1.jpg`,
  twitterCard: 'summary_large_image' as const,
}

export const pageSeo = {
  home: {
    title: defaultSeo.title,
    description: defaultSeo.description,
    path: '/',
  },
  about: {
    title: `About StratXG | Business Consulting & Digital Transformation Firm`,
    description:
      'StratXG is a business consulting and digital transformation firm. We help enterprises with strategy, operational excellence, AI-led technology and program governance.',
    path: '/about',
  },
  aboutOld: {
    title: `About | ${site.name}`,
    description:
      'Learn who StratXG is — a digital consulting firm reinvigorating growth through strategic repositioning, knowledge services, and innovative technologies.',
    path: '/about-old',
  },
  advisors: {
    title: `Advisors | ${site.name}`,
    description:
      "Meet StratXG's advisory council: senior practitioners in strategy, digital technology, industry and people transformation who guide our consulting and digital transformation engagements.",
    path: '/advisors',
  },
  clients: {
    title: `Clients | ${site.name}`,
    description:
      'Organizations that trust StratXG for consulting, digital transformation, and profitable growth.',
    path: '/clients',
  },
  industries: {
    title: `Industries | StratXG Business Consulting & Digital Transformation`,
    description:
      'StratXG brings business consulting and digital transformation to infrastructure, energy, utilities, smart cities, manufacturing, healthcare, insurance and education.',
    path: '/industries',
  },
  media: {
    title: `Media & Newsroom | StratXG Business Consulting & Digital Transformation`,
    description:
      'News, recognitions, alliances and events from StratXG, a business consulting and digital transformation firm.',
    path: '/media',
  },
  academy: {
    title: `StratXG Academy | Lean Six Sigma, Project Management & Digital Certifications`,
    description:
      'StratXG Academy offers accredited certifications and practical programs in Lean Six Sigma, project management, data and digital skills, leadership, and compliance and safety.',
    path: '/academy',
  },
  contact: {
    title: `Contact | ${site.name}`,
    description:
      'Get a quote or request a conversation with StratXG Consulting in Pune — strategy, transformation, and growth.',
    path: '/contact',
  },
} as const

export type PageSeoKey = keyof typeof pageSeo
