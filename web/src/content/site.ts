export const site = {
  name: 'StratXG',
  legalName: 'StratXG Consulting Private Limited',
  tagline: 'Strategy · Transformation · Growth',
  email: 'info@stratxg.com',
  supportEmail: 'support@stratxg.com',
  phones: ['+(91) 976 921 1415', '+(91) 870 069 2070'],
  address:
    'STRATXG CONSULTING PRIVATE LIMITED Sher-e-punjab, Andheri (East), Mumbai, Maharashtra 400093, India',
  logo: '/images/logo.png',
  logoWhite: '/images/logo-white.png',
  legacyBaseUrl:
    import.meta.env.VITE_LEGACY_BASE_URL ?? 'https://www.stratxg.com',
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Advisors', to: '/advisors' },
  { label: 'Clients', to: '/clients' },
  { label: 'Industries', to: '/industries' },
  { label: 'Contact', to: '/contact' },
] as const

export const externalLinks = [
  { label: 'Academy', href: '/academy' },
  { label: 'VentureCap', href: '/venturecap' },
  { label: 'Media', href: '/media' },
] as const

export const footerExploreLinks = [
  { label: 'Academy', href: '/academy' },
  { label: 'Media', href: '/media' },
  { label: 'VentureCap', href: '/venturecap' },
  { label: 'Corporate responsibility', href: `${site.legacyBaseUrl}/csr.php` },
] as const
