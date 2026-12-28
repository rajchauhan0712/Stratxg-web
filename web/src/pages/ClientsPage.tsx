import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ArrowDown,
  ArrowRight,
  Award,
  Building2,
  Cpu,
  Globe,
  GraduationCap,
  Handshake,
  HeartPulse,
  Landmark,
  MapPin,
  Sun,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import {
  clientsNew,
  type ClientGroup,
  type ClientGroupId,
  type ClientLogo,
  type ClientsAccent,
  type PartnerFilterId,
} from '../content/clientsNew'
import { pageSeo } from '../content/seo'
import { Seo } from '../components/Seo'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const eyebrowLight =
  'font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark mb-3'

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const ghostOnDark = `inline-flex items-center justify-center gap-2 rounded-md border border-white/30 font-display font-medium tracking-wide text-white transition-[transform,background-color,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-white hover:bg-white/10 active:scale-[0.97] ${focusRing}`

const accentText: Record<ClientsAccent, string> = {
  brand: 'text-brand',
  accent: 'text-accent-dark',
  brandSoft: 'text-brand-soft',
  accentDark: 'text-accent-dark',
}

const accentTop: Record<ClientsAccent, string> = {
  brand: 'border-t-brand',
  accent: 'border-t-accent',
  brandSoft: 'border-t-brand-soft',
  accentDark: 'border-t-accent-dark',
}

const accentFill: Record<ClientsAccent, string> = {
  brand: 'bg-brand',
  accent: 'bg-accent',
  brandSoft: 'bg-brand-soft',
  accentDark: 'bg-accent-dark',
}

const accentBadge: Record<ClientsAccent, string> = {
  brand: 'bg-brand/10 text-brand',
  accent: 'bg-accent/20 text-ink',
  brandSoft: 'bg-brand-soft/10 text-brand-soft',
  accentDark: 'bg-accent-dark/15 text-ink',
}

const groupIcon: Record<ClientGroupId, LucideIcon> = {
  mnc: Globe,
  domestic: Building2,
}

const trackIcon: Record<Exclude<PartnerFilterId, 'all'>, LucideIcon> = {
  data: Cpu,
  health: HeartPulse,
  fin: Landmark,
  iot: MapPin,
  energy: Sun,
}

type PartnerWithIcon = (typeof clientsNew.partnerWith.items)[number]['icon']

const partnerWithIcon: Record<PartnerWithIcon, LucideIcon> = {
  technology: Cpu,
  implementation: Wrench,
  channel: Handshake,
  academic: GraduationCap,
}

export function ClientsPage() {
  const seo = pageSeo.clients
  const {
    pageTitle,
    geo,
    wall,
    testimonials,
    institutional,
    ecosystem,
    partnerWith,
    cta,
  } = clientsNew
  const [clientFilter, setClientFilter] = useState<'all' | ClientGroupId>('all')
  const [filter, setFilter] = useState<PartnerFilterId>('all')
  const reduced = usePrefersReducedMotion()

  const totalClients = wall.groups.reduce((sum, g) => sum + g.items.length, 0)
  const visibleGroups =
    clientFilter === 'all'
      ? wall.groups
      : wall.groups.filter((group) => group.id === clientFilter)

  const visiblePartners =
    filter === 'all'
      ? ecosystem.items
      : ecosystem.items.filter((item) => item.track === filter)

  const swap = {
    initial: reduced ? false : { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.2, ease: [0.23, 1, 0.32, 1] as const },
  }

  return (
    <>
      <Seo title={seo.title} description={seo.description} path={seo.path} />

      {/* Same width, overlay and brand wash as PageHero. min-height keeps
          the shared banner length, and lets geo pills sit fully on small screens. */}
      <section className="relative isolate overflow-hidden bg-brand text-white">
        <img
          src={pageTitle.background}
          alt=""
          width={1600}
          height={600}
          decoding="async"
          loading="eager"
          fetchPriority="low"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand/70 via-brand/80 to-brand" />
        <div className="relative mx-auto flex min-h-[24rem] w-full max-w-6xl flex-col justify-center px-5 py-10 md:min-h-[26rem] md:px-8 md:py-12">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
            {pageTitle.eyebrow}
          </p>
          <h1 className="max-w-3xl text-4xl md:text-5xl text-balance text-white">
            {pageTitle.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80 leading-relaxed">
            {pageTitle.subtitle}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button to="/contact" variant="onDark">
              Become our next success story
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
            <a href="#clients" className={`${ghostOnDark} px-5 py-2.5 text-sm`}>
              See our clients
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>
          <ul aria-label="Countries we work in" className="mt-4 flex flex-wrap gap-1.5">
            {geo.map((place) => (
              <li
                key={place}
                className="inline-flex items-center rounded-full border border-white/30 px-3 py-1 font-display text-xs font-medium text-white md:py-1.5 md:text-sm"
              >
                {place}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CLIENT WALL */}
      <Section id="clients" className="scroll-mt-16">
        <header className="mb-8 max-w-3xl">
          <p className={eyebrowLight}>{wall.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl text-balance text-ink">
            {wall.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            {wall.lead}
          </p>
        </header>

        <div className="mb-8 grid overflow-hidden rounded-2xl border border-line bg-surface-elevated lg:grid-cols-[auto_minmax(0,1fr)]">
          <div
            role="group"
            aria-label="Filter clients"
            className="grid grid-cols-3 divide-x divide-line"
          >
            <ClientStatFilter
              label="All clients"
              count={totalClients}
              active={clientFilter === 'all'}
              onClick={() => setClientFilter('all')}
            />
            {wall.groups.map((group) => (
              <ClientStatFilter
                key={group.id}
                label={group.statLabel}
                count={group.items.length}
                active={clientFilter === group.id}
                onClick={() => setClientFilter(group.id)}
              />
            ))}
          </div>
          <div className="flex flex-col justify-center border-t border-line px-5 py-4 lg:border-t-0 lg:border-l lg:px-7">
            <p className="font-display text-sm text-ink-muted">{wall.sectorsLabel}</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {wall.sectors.map((sector) => (
                <li
                  key={sector}
                  className="rounded-full bg-brand/[0.06] px-2.5 py-1 font-display text-xs font-medium text-brand"
                >
                  {sector}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <motion.div key={clientFilter} {...swap}>
          <div className="mb-5 flex flex-wrap gap-x-8 gap-y-3">
            {visibleGroups.map((group) => (
              <ClientGroupLegend key={group.id} group={group} />
            ))}
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {visibleGroups.flatMap((group) =>
              group.items.map((item) => (
                <li key={item.name} className="min-w-0">
                  <ClientTile item={item} group={group} />
                </li>
              )),
            )}
          </ul>
        </motion.div>
      </Section>

      {/* TESTIMONIALS */}
      <Section className="bg-surface-elevated">
        <header className="mb-10 max-w-3xl">
          <p className={eyebrowLight}>{testimonials.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl text-balance text-ink">
            {testimonials.title}
          </h2>
        </header>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <Reveal className="min-w-0 h-full">
            <article className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-brand p-7 text-white md:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full bg-accent/15 blur-2xl"
              />
              <span className="relative inline-flex self-start rounded-md bg-accent px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
                {testimonials.featured.tag}
              </span>
              <blockquote className="relative mt-5 text-lg font-medium leading-relaxed text-white md:text-xl">
                “{testimonials.featured.quote}”
              </blockquote>
              <div className="relative mt-auto pt-8">
                <PersonChip
                  name={testimonials.featured.name}
                  role={testimonials.featured.role}
                  initials={testimonials.featured.initials}
                  avatar={testimonials.featured.avatar}
                  tone="dark"
                />
              </div>
            </article>
          </Reveal>

          <div className="grid gap-6">
            {testimonials.items.map((item, i) => (
              <Reveal key={item.name} index={i} className="min-w-0 h-full">
                <article
                  className={`flex h-full flex-col rounded-2xl border border-line border-t-4 bg-surface p-6 ${accentTop[item.accent]}`}
                >
                  <span
                    className={`font-display text-[11px] font-bold uppercase tracking-[0.08em] ${accentText[item.accent]}`}
                  >
                    {item.tag}
                  </span>
                  <blockquote className="mt-2.5 text-[15px] leading-relaxed text-ink">
                    “{item.quote}”
                  </blockquote>
                  <div className="mt-auto pt-5">
                    <PersonChip
                      name={item.name}
                      role={item.role}
                      initials={item.initials}
                      avatar={item.avatar}
                      accent={item.accent}
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* INSTITUTIONAL */}
      <Section
        dark
        eyebrow={institutional.eyebrow}
        title={institutional.title}
        description={institutional.lead}
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {institutional.items.map((item, i) => (
            <Reveal key={item.name} index={i % 3} className="min-w-0 h-full">
              <article className="flex h-full flex-col rounded-2xl border border-white/10 border-t-4 border-t-accent bg-white/[0.06] p-6">
                <div className="mb-5 flex h-16 w-36 max-w-full items-center justify-center rounded-lg bg-white px-3 py-2">
                  {'logo' in item && item.logo ? (
                    <img
                      src={item.logo}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="max-h-12 max-w-full object-contain"
                    />
                  ) : (
                    <Award aria-hidden="true" className="size-8 text-brand" />
                  )}
                </div>
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
                  {item.kicker}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* PARTNER ECOSYSTEM */}
      <Section
        id="partners"
        className="scroll-mt-16 bg-surface-elevated"
        eyebrow={ecosystem.eyebrow}
        title={ecosystem.title}
        description={ecosystem.lead}
      >
        <div
          role="group"
          aria-label="Filter partners by category"
          className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {ecosystem.filters.map((tab) => (
            <FilterChip
              key={tab.id}
              label={tab.label}
              count={
                tab.id === 'all'
                  ? ecosystem.items.length
                  : ecosystem.items.filter((item) => item.track === tab.id).length
              }
              active={filter === tab.id}
              onClick={() => setFilter(tab.id)}
            />
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visiblePartners.length}{' '}
          {visiblePartners.length === 1 ? 'partner' : 'partners'}
        </p>

        <motion.ul
          key={filter}
          {...swap}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visiblePartners.map((partner) => (
            <li key={partner.name} className="min-w-0">
              <PartnerCard partner={partner} />
            </li>
          ))}
        </motion.ul>
      </Section>

      {/* PARTNER WITH US */}
      <Section
        eyebrow={partnerWith.eyebrow}
        title={partnerWith.title}
        description={partnerWith.lead}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partnerWith.items.map((item, i) => {
            const Icon = partnerWithIcon[item.icon]
            return (
              <Reveal key={item.title} index={i % 3} className="min-w-0 h-full">
                <article className="relative h-full overflow-hidden rounded-2xl border border-line bg-surface-elevated p-6">
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${accentFill[item.accent]}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`mb-4 grid size-10 place-items-center rounded-lg ${accentBadge[item.accent]}`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-brand">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Section>

      {/* CTA */}
      <section className="pt-4 pb-12 md:pt-8 md:pb-16">
        <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-brand px-6 py-12 text-center text-white sm:px-8 md:px-14 md:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-accent/12 blur-2xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl md:text-4xl text-balance">{cta.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/75">
                {cta.body}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button to={cta.primary.to} variant="onDark" size="lg">
                  {cta.primary.label}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Button>
                <Link
                  to={cta.secondary.to}
                  className={`${ghostOnDark} px-7 py-3.5 text-base`}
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

type Partner = (typeof clientsNew.ecosystem.items)[number]

function FilterChip({
  label,
  count,
  active,
  onClick,
}: {
  label: string
  count: number
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-left font-display text-sm transition-[background-color,color,border-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-quart)] active:scale-[0.97] ${focusRing} ${
        active
          ? 'border-brand bg-brand text-white'
          : 'border-line bg-surface-elevated text-ink-muted hover:border-brand/30 hover:text-brand'
      }`}
    >
      {label}
      <span
        className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums leading-none ${
          active ? 'bg-white/15 text-white' : 'bg-line/80 text-ink-muted'
        }`}
      >
        {count}
      </span>
    </button>
  )
}

function ClientStatFilter({
  label,
  count,
  active,
  onClick,
}: {
  label: string
  count: number
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`relative flex cursor-pointer flex-col items-start justify-start gap-1.5 px-3 py-4 text-left font-display transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out-quart)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent sm:px-7 sm:py-5 ${
        active ? 'bg-brand text-white' : 'text-brand hover:bg-brand/[0.04]'
      }`}
    >
      <span className="text-2xl font-semibold leading-none tabular-nums sm:text-3xl">
        {count}
      </span>
      <span className={`text-xs sm:text-sm ${active ? 'text-white/85' : 'text-ink-muted'}`}>
        {label}
      </span>
      {active ? (
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-accent" />
      ) : null}
    </button>
  )
}

function ClientGroupLegend({ group }: { group: ClientGroup }) {
  const Icon = groupIcon[group.id]

  return (
    <div className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className={`grid size-8 shrink-0 place-items-center rounded-lg ${
          group.id === 'mnc' ? 'bg-brand text-white' : 'bg-accent text-ink'
        }`}
      >
        <Icon className="size-4" />
      </span>
      <p className="font-display text-sm text-ink-muted">
        <span className="font-semibold text-brand">{group.title}</span>
        <span aria-hidden="true"> · </span>
        {group.subtitle}
      </p>
    </div>
  )
}

function ClientTile({ item, group }: { item: ClientLogo; group: ClientGroup }) {
  const [logoFailed, setLogoFailed] = useState(false)
  const showLogo = Boolean(item.logo) && !logoFailed

  return (
    <figure
      className={`flex h-full flex-col items-center rounded-xl border border-line border-b-[3px] bg-surface-elevated px-3 pt-4 pb-3 text-center transition-[border-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-x-brand/30 hover:border-t-brand/30 ${
        group.id === 'mnc' ? 'border-b-brand/70' : 'border-b-accent'
      }`}
    >
      <div className="flex h-16 w-full items-center justify-center">
        {showLogo ? (
          <img
            src={item.logo}
            alt=""
            loading="lazy"
            decoding="async"
            className="max-h-16 max-w-[88%] object-contain"
            onError={() => setLogoFailed(true)}
          />
        ) : (
          <span aria-hidden="true" className="flex flex-col items-center font-display">
            <strong
              className={`font-bold leading-tight text-brand ${
                item.wordmark ? 'text-3xl tracking-wide' : 'text-base'
              }`}
            >
              {item.wordmark?.text ?? item.name}
            </strong>
            {item.wordmark ? (
              <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-accent-dark">
                {item.wordmark.sub}
              </span>
            ) : null}
          </span>
        )}
      </div>
      <figcaption className="mt-3 flex min-h-8 items-center font-display text-xs font-medium leading-snug text-ink-muted [overflow-wrap:anywhere]">
        <span>
          {item.name}
          <span className="sr-only"> ({group.title})</span>
        </span>
      </figcaption>
    </figure>
  )
}

function PartnerCard({ partner }: { partner: Partner }) {
  const [logoFailed, setLogoFailed] = useState(false)
  const showLogo = 'logo' in partner && Boolean(partner.logo) && !logoFailed
  const TrackIcon = trackIcon[partner.track]

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-brand/30">
      <div className="flex h-20 items-center justify-center rounded-xl border border-line/70 bg-white px-4">
        {showLogo ? (
          <img
            src={partner.logo}
            alt=""
            loading="lazy"
            decoding="async"
            className="max-h-14 max-w-[70%] object-contain"
            onError={() => setLogoFailed(true)}
          />
        ) : (
          <span
            aria-hidden="true"
            className="grid size-12 place-items-center rounded-full bg-brand/[0.07] text-brand"
          >
            <TrackIcon className="size-6" />
          </span>
        )}
      </div>
      <span
        className={`mt-5 inline-flex self-start rounded-md px-2 py-0.5 font-display text-[11px] font-bold uppercase tracking-[0.06em] ${accentBadge[partner.accent]}`}
      >
        {partner.category}
      </span>
      <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-brand">
        {partner.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{partner.body}</p>
      {'location' in partner && partner.location ? (
        <p className="mt-auto flex items-center gap-1.5 pt-4 font-display text-sm font-medium text-brand">
          <MapPin aria-hidden="true" className="size-4 text-accent-dark" />
          {partner.location}
        </p>
      ) : null}
    </article>
  )
}

function PersonChip({
  name,
  role,
  initials,
  avatar,
  accent = 'brand',
  tone = 'light',
}: {
  name: string
  role: string
  initials: string
  avatar: string
  accent?: ClientsAccent
  tone?: 'light' | 'dark'
}) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div className="flex items-center gap-3">
      {imageFailed ? (
        <span
          aria-hidden="true"
          className={`grid size-[52px] shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white ${
            tone === 'dark' ? 'bg-white/18' : accentFill[accent]
          }`}
        >
          {initials}
        </span>
      ) : (
        <img
          src={avatar}
          alt=""
          width={52}
          height={52}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="size-[52px] shrink-0 rounded-full object-cover object-top"
        />
      )}
      <p className="min-w-0">
        <strong
          className={`block font-display text-sm font-semibold [overflow-wrap:anywhere] ${
            tone === 'dark' ? 'text-white' : 'text-brand'
          }`}
        >
          {name}
        </strong>
        <span
          className={`text-sm ${tone === 'dark' ? 'text-white/80' : 'text-ink-muted'}`}
        >
          {role}
        </span>
      </p>
    </div>
  )
}
