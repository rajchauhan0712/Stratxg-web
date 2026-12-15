import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { footerExploreLinks, navLinks, site } from '../../content/site'

const headingClass =
  'font-display text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-5'
const linkClass =
  'inline-block text-white/70 transition-colors duration-[var(--duration-fast)] hover:text-white focus-visible:text-white outline-none focus-visible:underline underline-offset-4'
const contactLinkClass =
  'text-white/70 transition-colors duration-[var(--duration-fast)] hover:text-white'
const iconClass = 'mt-1 size-4 shrink-0 text-accent'

export function Footer() {
  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_1.4fr] lg:gap-10">
        <div>
          <Link
            to="/"
            aria-label={`${site.name} home`}
            className="inline-block rounded-sm bg-white p-1.5 outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            <img
              src={site.logo}
              alt={site.name}
              className="h-9 w-auto select-none [clip-path:inset(2px)]"
            />
          </Link>
          <p className="mt-5 max-w-xs text-white/70 leading-relaxed">
            {site.tagline}. We help organizations turn complex challenges into
            clear, sustainable progress.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-5 inline-flex items-center gap-2.5 text-sm font-medium text-white hover:text-accent transition-colors duration-[var(--duration-fast)]"
          >
            <Mail aria-hidden className="size-4 shrink-0" />
            {site.email}
          </a>
        </div>

        <nav aria-label="Company">
          <p className={headingClass}>Company</p>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Explore">
          <p className={headingClass}>Explore</p>
          <ul className="space-y-3">
            {footerExploreLinks.map((link) => (
              <li key={link.label}>
                {link.href.startsWith('/') ? (
                  <Link to={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={headingClass}>Get in touch</p>
          <ul className="space-y-4 text-sm leading-relaxed">
            <li className="flex gap-3">
              <MapPin aria-hidden className={iconClass} />
              <address className="not-italic text-white/70 max-w-[17rem]">
                {site.address}
              </address>
            </li>
            {site.phones.map((phone) => (
              <li key={phone} className="flex items-center gap-3">
                <Phone aria-hidden className="size-4 shrink-0 text-accent" />
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                  className={contactLinkClass}
                >
                  {phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 md:px-8 py-5 text-sm text-white/50 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {site.legalName}
          </span>
          <span>ISO 9001:2015 &amp; ISO/IEC 27001:2013 Certified</span>
        </div>
      </div>
    </footer>
  )
}
