import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  advisors,
  type AdvisorFilterId,
} from '../content/advisors'
import { pageSeo } from '../content/seo'
import { Seo } from '../components/Seo'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const eyebrowLight =
  'font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark mb-3'

type AccentKey = (typeof advisors.groups)[number]['accent']
type AdvisorGroup = (typeof advisors.groups)[number]

const accentDot: Record<AccentKey, string> = {
  brand: 'bg-brand',
  accent: 'bg-accent',
  brandSoft: 'bg-brand-soft',
  accentDark: 'bg-accent-dark',
}

const accentWash: Record<AccentKey, string> = {
  brand: 'bg-brand/[0.06]',
  accent: 'bg-accent/15',
  brandSoft: 'bg-brand-soft/10',
  accentDark: 'bg-accent-dark/12',
}

const accentFallback: Record<AccentKey, string> = {
  brand: 'bg-brand',
  accent: 'bg-accent',
  brandSoft: 'bg-brand-soft',
  accentDark: 'bg-accent-dark',
}

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

export function AdvisorsPage() {
  const seo = pageSeo.advisors
  const { pageTitle, stats, intro, council, filters, groups, cta } = advisors
  const [filter, setFilter] = useState<AdvisorFilterId>('all')
  const reduced = usePrefersReducedMotion()

  const totalPeople = groups.reduce((n, g) => n + g.people.length, 0)
  const filterCount = (id: AdvisorFilterId) =>
    id === 'all'
      ? totalPeople
      : (groups.find((g) => g.id === id)?.people.length ?? 0)

  const visibleGroups =
    filter === 'all' ? groups : groups.filter((g) => g.id === filter)

  return (
    <>
      <Seo title={seo.title} description={seo.description} path={seo.path} />

      {/* HERO — same padding band as PageHero; image anchored so faces stay in frame */}
      <section className="relative isolate overflow-hidden bg-brand text-white">
        <img
          src={pageTitle.background}
          alt=""
          width={1600}
          height={600}
          decoding="async"
          loading="eager"
          fetchPriority="low"
          className="absolute inset-0 h-full w-full object-cover object-[center_18%] opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/88 to-brand/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand/25 via-transparent to-brand/70" />

        <div className="relative mx-auto max-w-6xl px-5 md:px-8 py-24 md:py-32">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
            {pageTitle.eyebrow}
          </p>
          <h1 className="max-w-3xl text-4xl md:text-5xl text-balance text-white">
            {pageTitle.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80 leading-relaxed">
            {pageTitle.subtitle}
          </p>

          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4 md:gap-x-10">
            {stats.map((stat) => (
              <div key={stat.label} className="min-w-[7rem]">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-2xl md:text-3xl font-semibold tabular-nums leading-none text-white">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-sm text-white/70">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* INTRO */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14 items-start">
          <div className="min-w-0">
            <p className={eyebrowLight}>{intro.eyebrow}</p>
            <h2 className="text-3xl md:text-4xl text-balance text-ink mb-6">
              {intro.title}
            </h2>
            <p className="text-lg leading-relaxed text-ink-muted">
              {intro.lead}
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">{intro.body}</p>
          </div>

          <div className="grid gap-3 min-w-0">
            {intro.steps.map((step, i) => (
              <Reveal key={step.title} index={i % 3} className="min-w-0">
                <div className="flex gap-4 rounded-xl border border-line bg-surface-elevated p-5">
                  <b
                    aria-hidden="true"
                    className="font-display text-2xl font-bold leading-none tabular-nums text-accent-dark shrink-0 pt-0.5"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </b>
                  <p className="min-w-0 text-sm leading-relaxed text-ink-muted">
                    <strong className="mb-0.5 block font-display text-base font-semibold text-brand">
                      {step.title}
                    </strong>
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ADVISORS BY PRACTICE */}
      <Section
        id="advisors"
        eyebrow={council.eyebrow}
        title={council.title}
        className="bg-surface-elevated"
      >
        <div
          role="tablist"
          aria-label="Filter advisors by practice area"
          className="mb-10 flex flex-wrap gap-2"
        >
          {filters.map((tab) => {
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
            className="space-y-8"
          >
            {visibleGroups.map((group) => (
              <PracticeGroup key={group.id} group={group} />
            ))}
          </motion.div>
        </AnimatePresence>
      </Section>

      {/* CTA — match FinalCta: equal top/bottom air so the card isn’t stuck to the section above */}
      <section className="pt-16 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
          <div className="relative w-full overflow-hidden rounded-2xl bg-brand px-8 py-12 text-white md:px-14 md:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-accent/12 blur-2xl"
            />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl md:text-4xl text-balance">{cta.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70">
                {cta.body}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to={cta.primary.to} variant="onDark" size="lg">
                  {cta.primary.label} →
                </Button>
                <Link
                  to={cta.secondary.to}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-7 py-3.5 font-display text-base font-medium tracking-wide text-white transition-[transform,background-color,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-white hover:bg-white/10 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {cta.secondary.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function PracticeGroup({ group }: { group: AdvisorGroup }) {
  return (
    <section
      aria-labelledby={`practice-${group.id}`}
      className="rounded-2xl border border-line bg-surface p-5 md:p-7"
    >
      <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`size-2.5 shrink-0 rounded-full ${accentDot[group.accent]}`}
            />
            <h3
              id={`practice-${group.id}`}
              className="font-display text-xl md:text-2xl font-semibold text-brand"
            >
              {group.title}
            </h3>
          </div>
          <p className="mt-2 max-w-2xl text-sm md:text-base leading-relaxed text-ink-muted">
            {group.description}
          </p>
        </div>
        <span
          className={`inline-flex shrink-0 self-start items-center rounded-full px-3 py-1 font-display text-xs font-semibold tabular-nums text-brand ${accentWash[group.accent]}`}
        >
          {group.people.length}{' '}
          {group.people.length === 1 ? 'advisor' : 'advisors'}
        </span>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {group.people.map((person) => (
          <AdvisorCard
            key={person.name}
            name={person.name}
            title={person.title}
            image={person.image}
            accent={group.accent}
          />
        ))}
      </div>
    </section>
  )
}

type AdvisorCardProps = {
  name: string
  title: string
  image: string
  accent: AccentKey
}

function AdvisorCard({ name, title, image, accent }: AdvisorCardProps) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="group flex h-full items-center gap-4 rounded-xl border border-line bg-surface-elevated p-3.5 transition-[border-color,background-color,transform] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-brand/25 hover:bg-white active:scale-[0.99]">
      <div className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-xl bg-line/40">
        {imageFailed ? (
          <div
            aria-hidden="true"
            className={`grid h-full w-full place-items-center font-display text-lg font-bold text-white ${accentFallback[accent]}`}
          >
            {initialsOf(name)}
          </div>
        ) : (
          <img
            src={image}
            alt={name}
            width={72}
            height={72}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
          />
        )}
      </div>
      <div className="min-w-0">
        <h4 className="font-display text-[15px] font-semibold leading-snug text-brand [overflow-wrap:anywhere]">
          {name}
        </h4>
        <p className="mt-1 text-sm leading-snug text-ink-muted">{title}</p>
      </div>
    </article>
  )
}
