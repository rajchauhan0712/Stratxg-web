import { Link } from 'react-router-dom'
import {
  industriesPage,
  type IndustryAccent,
  type IndustryLink,
} from '../content/industries'
import { pageSeo } from '../content/seo'
import { site } from '../content/site'
import { Seo } from '../components/Seo'
import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'

const eyebrowLight =
  'font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark mb-3'

const accentBar: Record<IndustryAccent, string> = {
  brand: 'bg-brand',
  accent: 'bg-accent',
  brandSoft: 'bg-brand-soft',
  accentDark: 'bg-accent-dark',
}

const accentText: Record<IndustryAccent, string> = {
  brand: 'text-brand',
  accent: 'text-accent-dark',
  brandSoft: 'text-brand-soft',
  accentDark: 'text-accent-dark',
}

const accentDot: Record<IndustryAccent, string> = {
  brand: 'bg-brand',
  accent: 'bg-accent',
  brandSoft: 'bg-brand-soft',
  accentDark: 'bg-accent-dark',
}

function resolveCtaHref(link: IndustryLink) {
  if (link.kind === 'internal') return link.to
  return `${site.legacyBaseUrl}/${link.slug}.php`
}

export function IndustriesPage() {
  const seo = pageSeo.industries
  const { pageTitle, approach, sectors, industries, jumpLinks, tech, cta } =
    industriesPage

  return (
    <>
      <Seo title={seo.title} description={seo.description} path={seo.path} />

      <PageHero
        title={pageTitle.title}
        subtitle={pageTitle.subtitle}
        background={pageTitle.background}
        eyebrow={pageTitle.eyebrow}
        imageClassName="opacity-35"
      >
        <nav
          aria-label="Jump to industry"
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {jumpLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center rounded-full border border-white/30 px-3 py-1.5 font-display text-xs font-medium text-white transition-[background-color,border-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-quart)] hover:border-white/55 hover:bg-white/10 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* APPROACH */}
      <Section>
        <header className="mb-10 max-w-3xl">
          <p className={eyebrowLight}>{approach.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl text-balance text-ink">
            {approach.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            {approach.lead}
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {approach.steps.map((step, i) => (
            <Reveal key={step.label} index={i % 3} className="min-w-0 h-full">
              <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface-elevated p-6 pt-7">
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 ${accentBar[step.accent]}`}
                />
                <p
                  className={`font-display text-[11px] font-bold uppercase tracking-[0.12em] ${accentText[step.accent]} mb-3`}
                >
                  {step.label}
                </p>
                <h3 className="font-display text-lg font-semibold text-brand mb-2">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {step.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* INDUSTRY CARDS */}
      <Section
        eyebrow={sectors.eyebrow}
        title={sectors.title}
        className="bg-surface-elevated"
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {industries.map((industry, i) => (
            <Reveal key={industry.id} index={i % 3} className="min-w-0 h-full">
              <IndustryCard industry={industry} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CAPABILITIES STRIP */}
      <Section dark eyebrow={tech.eyebrow} title={tech.title} description={tech.lead}>
        <div className="mb-10 grid gap-4 md:grid-cols-2">
          {tech.practices.map((practice, i) => (
            <Reveal key={practice.to} index={i} className="min-w-0 h-full">
              <Link
                to={practice.to}
                className="group flex h-full flex-col rounded-2xl border border-white/12 bg-white/[0.06] p-6 transition-[background-color,border-color,transform] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-white/30 hover:bg-white/10 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:p-7"
              >
                <p className="mb-2 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
                  {practice.tag}
                </p>
                <h3 className="font-display text-xl font-semibold text-white">{practice.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{practice.body}</p>
                <span className="mt-auto pt-5 font-display text-sm font-semibold text-accent transition-colors group-hover:text-white">
                  Explore →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="flex flex-wrap gap-2.5">
          {tech.items.map((item) => (
            <span
              key={item}
              className="inline-flex items-center rounded-full border border-white/25 px-4 py-2.5 font-display text-sm font-medium text-white"
            >
              {item}
            </span>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="pt-16 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-brand px-8 py-12 text-center text-white md:px-14 md:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-accent/12 blur-2xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl md:text-4xl text-balance">{cta.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70">
                {cta.body}
              </p>
              <div className="mt-8 flex justify-center">
                <Button to={cta.primary.to} variant="onDark" size="lg">
                  {cta.primary.label} →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

type Industry = (typeof industriesPage.industries)[number]

function IndustryCard({ industry }: { industry: Industry }) {
  const href = resolveCtaHref(industry.cta.link)
  const isInternal = industry.cta.link.kind === 'internal'

  return (
    <article
      id={industry.id}
      className="group flex h-full scroll-mt-24 flex-col rounded-2xl border border-line bg-surface p-6 md:p-7 transition-[border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-brand/25 hover:shadow-[0_16px_38px_-24px_rgba(54,17,52,0.35)] hover:-translate-y-0.5"
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.12em] ${accentText[industry.accent]}`}
      >
        <span
          aria-hidden="true"
          className={`size-2.5 shrink-0 rounded-[3px] ${accentDot[industry.accent]}`}
        />
        {industry.tag}
      </div>

      <h3 className="font-display text-xl font-semibold text-brand text-balance mb-3">
        {industry.title}
      </h3>
      <p className="text-sm leading-relaxed text-ink-muted mb-5">
        {industry.summary}
      </p>

      <p className="font-display text-[11px] font-bold uppercase tracking-[0.1em] text-brand mb-2">
        How we help
      </p>
      <ul className="mb-5 grid gap-2">
        {industry.help.map((item) => (
          <li
            key={item}
            className="relative pl-[18px] text-sm leading-snug text-ink"
          >
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1.5 size-1.5 rounded-full ${accentDot[industry.accent]}`}
            />
            {item}
          </li>
        ))}
      </ul>

      <div className="mb-6 flex flex-wrap gap-2">
        {industry.chips.map((chip) => (
          <span
            key={chip}
            className="inline-flex items-center rounded-full border border-line bg-surface-elevated px-3 py-1 font-display text-xs font-semibold text-brand"
          >
            {chip}
          </span>
        ))}
      </div>

      {isInternal ? (
        <Link
          to={href}
          className="mt-auto inline-flex items-center gap-1 self-start pt-1 font-display text-sm font-semibold text-brand transition-colors duration-[var(--duration-fast)] hover:text-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {industry.cta.label} →
        </Link>
      ) : (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1 self-start pt-1 font-display text-sm font-semibold text-brand transition-colors duration-[var(--duration-fast)] hover:text-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {industry.cta.label} →
        </a>
      )}
    </article>
  )
}
