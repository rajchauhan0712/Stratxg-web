import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  Building2,
  GraduationCap,
  LogIn,
  Monitor,
  UserRound,
} from 'lucide-react'
import {
  academy,
  type AcademyAccent,
  type AcademyFilterId,
  type AcademyProgramLink,
} from '../content/academy'
import { pageSeo } from '../content/seo'
import { site } from '../content/site'
import { Seo } from '../components/Seo'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const eyebrowLight =
  'font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark mb-3'

const accentBar: Record<AcademyAccent, string> = {
  brand: 'bg-brand',
  accent: 'bg-accent',
  brandSoft: 'bg-brand-soft',
  accentDark: 'bg-accent-dark',
}

const accentText: Record<AcademyAccent, string> = {
  brand: 'text-brand',
  accent: 'text-accent-dark',
  brandSoft: 'text-brand-soft',
  accentDark: 'text-accent-dark',
}

const accentMark: Record<AcademyAccent, string> = {
  brand: 'bg-brand/[0.08] text-brand',
  accent: 'bg-accent/18 text-accent-dark',
  brandSoft: 'bg-brand-soft/12 text-brand-soft',
  accentDark: 'bg-accent-dark/14 text-accent-dark',
}

const accentBorder: Record<AcademyAccent, string> = {
  brand: 'border-l-brand',
  accent: 'border-l-accent',
  brandSoft: 'border-l-brand-soft',
  accentDark: 'border-l-accent-dark',
}

const wayIcons = {
  user: UserRound,
  building: Building2,
  graduation: GraduationCap,
  monitor: Monitor,
} as const

const portalIcons = {
  login: LogIn,
  graduation: GraduationCap,
} as const

function resolveProgramHref(link: AcademyProgramLink) {
  if (link.kind === 'internal') return link.to
  if (link.kind === 'external') return link.href
  return `${site.legacyBaseUrl}/${link.slug}.php`
}

export function AcademyPage() {
  const seo = pageSeo.academy
  const {
    pageTitle,
    ctas,
    portals,
    trust,
    ways,
    catalogue,
    programs,
    model,
    platform,
    credentials,
    batches,
    audiences,
  } = academy
  const [filter, setFilter] = useState<AcademyFilterId>('all')
  const reduced = usePrefersReducedMotion()

  const filterCount = (id: AcademyFilterId) =>
    id === 'all'
      ? programs.length
      : programs.filter((p) => p.track === id).length

  const visiblePrograms =
    filter === 'all' ? programs : programs.filter((p) => p.track === filter)

  return (
    <>
      <Seo title={seo.title} description={seo.description} path={seo.path} />

      {/* BANNER — custom composition: brand, headline, support, CTAs, trust */}
      <section className="relative isolate overflow-hidden bg-brand text-white">
        <img
          src={pageTitle.background}
          alt=""
          width={1600}
          height={700}
          decoding="async"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[center_30%] opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/90 to-brand/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand/20 via-transparent to-brand/80" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-accent/15 blur-3xl"
        />

        <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-end px-5 pb-0 pt-16 md:px-8 md:pt-20">
          <div className="max-w-3xl pb-10 md:pb-12">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
              {pageTitle.eyebrow}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] text-balance text-white leading-[1.1]">
              {pageTitle.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
              {pageTitle.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={ctas.primary.href}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-transparent bg-accent px-7 py-3.5 font-display text-base font-medium tracking-wide text-ink transition-[transform,background-color,color,border-color,opacity] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:bg-accent-dark active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {ctas.primary.label} →
              </a>
              <a
                href={ctas.secondary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/35 px-7 py-3.5 font-display text-base font-medium tracking-wide text-white transition-[transform,background-color,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-white hover:bg-white/10 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {ctas.secondary.label}
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-px border-t border-white/15 sm:grid-cols-4">
            {trust.map((item) => (
              <div
                key={item.title}
                className="py-5 pr-4 sm:py-6 sm:pr-6 first:pl-0"
              >
                <dt className="font-display text-sm md:text-[15px] font-semibold text-white">
                  {item.title}
                </dt>
                <dd className="mt-1 text-sm text-white/65 leading-snug">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* LEARNER PORTALS */}
      <section
        aria-label="Learner portals"
        className="border-b border-line bg-surface-elevated"
      >
        <div className="mx-auto grid w-full max-w-6xl gap-3 px-5 py-6 sm:grid-cols-2 md:gap-4 md:px-8 md:py-8">
          {portals.map((portal) => {
            const Icon = portalIcons[portal.icon]
            return (
              <a
                key={portal.title}
                href={portal.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-5 transition-[border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-[0_16px_38px_-24px_rgba(54,17,52,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand/[0.07] text-brand"
                >
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[11px] font-bold uppercase tracking-[0.14em] text-accent-dark">
                    {portal.eyebrow}
                  </span>
                  <span className="mt-0.5 block font-display text-lg font-semibold text-brand">
                    {portal.title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-ink-muted">
                    {portal.body}
                  </span>
                </span>
                <span className="hidden shrink-0 items-center gap-1 font-display text-sm font-semibold text-brand transition-colors duration-[var(--duration-fast)] group-hover:text-accent-dark lg:inline-flex">
                  {portal.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </a>
            )
          })}
        </div>
      </section>

      {/* WAYS TO LEARN */}
      <Section>
        <header className="mb-10 max-w-3xl">
          <p className={eyebrowLight}>{ways.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl text-balance text-ink">
            {ways.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            {ways.lead}
          </p>
        </header>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {ways.items.map((item, i) => {
            const Icon = wayIcons[item.icon]
            return (
              <Reveal key={item.title} index={i % 3} className="min-w-0 h-full">
                <article className="flex h-full flex-col rounded-xl border border-line bg-surface-elevated p-5 md:p-6 transition-[border-color,background-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-brand/25 hover:bg-white">
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/[0.07] text-brand"
                    >
                      <Icon size={18} strokeWidth={1.75} />
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-display text-[11px] font-bold uppercase tracking-[0.14em] tabular-nums text-accent-dark"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-brand mb-2 text-balance">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Section>

      {/* PROGRAM CATALOGUE */}
      <Section
        id="programs"
        eyebrow={catalogue.eyebrow}
        title={catalogue.title}
        className="bg-surface-elevated scroll-mt-24"
      >
        <div
          role="tablist"
          aria-label="Filter programs by track"
          className="mb-10 flex flex-wrap gap-2"
        >
          {catalogue.filters.map((tab) => {
            const isActive = filter === tab.id
            const count = filterCount(tab.id)
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setFilter(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-display text-sm transition-[background-color,color,border-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-quart)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive
                    ? 'border-brand bg-brand text-white'
                    : 'border-line bg-surface text-ink-muted hover:border-brand/30 hover:text-brand'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`size-2 rounded-full ${
                    isActive ? 'bg-accent' : accentBar[tab.accent]
                  }`}
                />
                {tab.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums leading-none ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'bg-line/80 text-ink-muted'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {visiblePrograms.map((prog) => (
              <ProgramCard key={prog.title} program={prog} />
            ))}
          </motion.div>
        </AnimatePresence>
      </Section>

      {/* LEARNING MODEL — typography-led steps (Advisors pattern), no connectors */}
      <Section dark eyebrow={model.eyebrow} title={model.title} description={model.lead}>
        <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {model.steps.map((step, i) => (
            <li key={step.title} className="min-w-0 h-full">
              <Reveal index={i % 3} className="h-full min-w-0">
                <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-white/12 bg-white/[0.07] px-5 pb-6 pt-7 md:px-6 transition-[background-color,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-white/22 hover:bg-white/[0.1]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 bg-accent"
                  />
                  <b
                    aria-hidden="true"
                    className="mb-5 block font-display text-3xl font-bold leading-none tabular-nums tracking-tight text-accent"
                  >
                    {step.num}
                  </b>
                  <h3 className="font-display text-xl font-semibold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/70">
                    {step.body}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center gap-2.5">
          <span className="mr-1 font-display text-sm font-semibold text-white/90">
            Formats:
          </span>
          {model.formats.map((fmt) => (
            <span
              key={fmt}
              className="inline-flex items-center rounded-full border border-white/20 px-4 py-2 font-display text-sm font-medium text-white/85 transition-[border-color,background-color] duration-[var(--duration-fast)] ease-[var(--ease-out-quart)] hover:border-white/40 hover:bg-white/[0.06]"
            >
              {fmt}
            </span>
          ))}
        </div>
      </Section>

      {/* LEARNXG + CREDENTIALS */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16 items-start">
          <div>
            <p className={eyebrowLight}>{platform.eyebrow}</p>
            <h2 className="text-3xl md:text-4xl text-balance text-ink mb-4">
              {platform.title}
            </h2>
            <p className="text-lg leading-relaxed text-ink-muted">
              {platform.lead}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {platform.features.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-xl border border-line bg-surface-elevated p-4"
                >
                  <strong className="block font-display text-sm font-semibold text-brand">
                    {feat.title}
                  </strong>
                  <span className="mt-0.5 block text-sm text-ink-muted">
                    {feat.detail}
                  </span>
                </div>
              ))}
            </div>
            <a
              href={platform.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1 font-display text-sm font-semibold text-brand transition-colors duration-[var(--duration-fast)] hover:text-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {platform.link.label} →
            </a>
          </div>

          <div>
            <p className={eyebrowLight}>{credentials.eyebrow}</p>
            <h2 className="text-3xl md:text-4xl text-balance text-ink mb-6">
              {credentials.title}
            </h2>
            <div className="grid gap-3">
              {credentials.items.map((item) => (
                <div
                  key={item.title}
                  className={`flex gap-3.5 items-start rounded-xl border border-line border-l-[3px] bg-surface-elevated px-4 py-3.5 ${accentBorder[item.accent]}`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 inline-flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full px-2 font-display text-[11px] font-bold tracking-tight tabular-nums ${accentMark[item.accent]}`}
                  >
                    {item.mark}
                  </span>
                  <p className="min-w-0">
                    <strong className="block font-display text-[15px] font-semibold text-brand">
                      {item.title}
                    </strong>
                    <span className="mt-0.5 block text-sm leading-snug text-ink-muted">
                      {item.detail}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* UPCOMING BATCHES */}
      <Section
        id="batches"
        eyebrow={batches.eyebrow}
        title={batches.title}
        description={batches.note}
        className="bg-surface-elevated scroll-mt-24"
      >
        <div className="overflow-hidden rounded-2xl border border-line">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="bg-brand text-white">
                  <th className="px-5 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.08em]">
                    Program
                  </th>
                  <th className="px-5 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.08em]">
                    Start date
                  </th>
                  <th className="px-5 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.08em]">
                    Format
                  </th>
                  <th className="px-5 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.08em]">
                    Duration
                  </th>
                  <th className="px-5 py-3.5">
                    <span className="sr-only">Action</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {batches.rows.map((row, i) => (
                  <tr
                    key={row.program}
                    className={i % 2 === 1 ? 'bg-surface' : 'bg-surface-elevated'}
                  >
                    <td className="px-5 py-4 font-display font-medium text-ink">
                      {row.program}
                    </td>
                    <td className="px-5 py-4 text-ink-muted">{row.start}</td>
                    <td className="px-5 py-4 text-ink-muted">{row.format}</td>
                    <td className="px-5 py-4 text-ink-muted">{row.duration}</td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        to="/contact"
                        className="font-display text-sm font-semibold text-brand transition-colors duration-[var(--duration-fast)] hover:text-accent-dark"
                      >
                        Enquire →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* AUDIENCE CTAs — matched pair, FinalCta language */}
      <section className="pt-16 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-5 md:grid-cols-2 md:gap-5 md:px-8">
          {audiences.map((aud) => (
            <div
              key={aud.title}
              className="relative flex flex-col overflow-hidden rounded-2xl bg-brand px-8 py-10 text-white md:px-10 md:py-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 size-44 rounded-full bg-accent/12 blur-2xl"
              />
              <div className="relative flex flex-1 flex-col">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-accent mb-3">
                  {aud.eyebrow}
                </p>
                <h2 className="text-2xl md:text-3xl text-balance text-white mb-3">
                  {aud.title}
                </h2>
                <p className="mb-8 max-w-md flex-1 leading-relaxed text-white/70">
                  {aud.body}
                </p>
                {aud.action.kind === 'internal' ? (
                  <Button to={aud.action.to} variant="onDark" size="lg">
                    {aud.action.label}
                  </Button>
                ) : (
                  <a
                    href={aud.action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center justify-center gap-2 rounded-md border border-white/30 px-7 py-3.5 font-display text-base font-medium tracking-wide text-white transition-[transform,background-color,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-white hover:bg-white/10 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {aud.action.label}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

type Program = (typeof academy.programs)[number]

function ProgramCard({ program }: { program: Program }) {
  const href = resolveProgramHref(program.link)
  const isInternal = program.link.kind === 'internal'
  const isAccredited = program.badges.some((b) =>
    b.toLowerCase().includes('accredited'),
  )

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface p-6 pt-7 transition-[border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-brand/25 hover:shadow-[0_16px_38px_-24px_rgba(54,17,52,0.35)] hover:-translate-y-0.5">
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 ${accentBar[program.accent]}`}
      />
      <p
        className={`font-display text-[11px] font-bold uppercase tracking-[0.1em] mb-2 ${accentText[program.accent]}`}
      >
        {program.trackLabel}
      </p>
      <h3 className="font-display text-lg font-semibold text-brand text-balance mb-2">
        {program.title}
      </h3>
      <p className="text-sm leading-relaxed text-ink-muted mb-4">
        {program.body}
      </p>
      <div className="mb-5 flex flex-wrap gap-1.5">
        {program.badges.map((badge) => (
          <span
            key={badge}
            className={`inline-flex items-center rounded-md border px-2.5 py-1 font-display text-[11px] font-semibold ${
              isAccredited && badge.toLowerCase().includes('accredited')
                ? 'border-accent/40 bg-accent/15 text-ink'
                : 'border-line bg-surface-elevated text-brand'
            }`}
          >
            {badge}
          </span>
        ))}
      </div>
      {isInternal ? (
        <Link
          to={href}
          className="mt-auto inline-flex items-center gap-1 self-start font-display text-sm font-semibold text-brand transition-colors duration-[var(--duration-fast)] hover:text-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {program.cta} →
        </Link>
      ) : (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1 self-start font-display text-sm font-semibold text-brand transition-colors duration-[var(--duration-fast)] hover:text-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {program.cta} →
        </a>
      )}
    </article>
  )
}
