import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  clientsNew,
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

const accentBar: Record<ClientsAccent, string> = {
  brand: 'bg-brand',
  accent: 'bg-accent',
  brandSoft: 'bg-brand-soft',
  accentDark: 'bg-accent-dark',
}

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

const accentLeft: Record<ClientsAccent, string> = {
  brand: 'border-l-brand',
  accent: 'border-l-accent',
  brandSoft: 'border-l-brand-soft',
  accentDark: 'border-l-accent-dark',
}

const accentFill: Record<ClientsAccent, string> = {
  brand: 'bg-brand',
  accent: 'bg-accent',
  brandSoft: 'bg-brand-soft',
  accentDark: 'bg-accent-dark',
}

const accentBadge: Record<ClientsAccent, string> = {
  brand: 'bg-brand text-white',
  accent: 'bg-accent text-ink',
  brandSoft: 'bg-brand-soft text-white',
  accentDark: 'bg-accent-dark text-white',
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
  const [filter, setFilter] = useState<PartnerFilterId>('all')
  const reduced = usePrefersReducedMotion()

  const visiblePartners =
    filter === 'all'
      ? ecosystem.items
      : ecosystem.items.filter((item) => item.track === filter)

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
              Become our next success story →
            </Button>
            <a
              href="#partners"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-5 py-2.5 font-display text-sm font-medium tracking-wide text-white transition-[transform,background-color,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-white hover:bg-white/10 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Explore our partner ecosystem
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {geo.map((place) => (
              <span
                key={place}
                className="inline-flex items-center rounded-full border border-white/30 px-3 py-1 font-display text-xs font-medium text-white md:py-1.5 md:text-sm"
              >
                {place}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT WALL */}
      <Section>
        <header className="mb-10 max-w-3xl">
          <p className={eyebrowLight}>{wall.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl text-balance text-ink">
            {wall.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            {wall.lead}
          </p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {wall.items.map((item, i) => (
            <Reveal key={item.name} index={i % 3} className="min-w-0 h-full">
              <ClientTile item={item} />
            </Reveal>
          ))}
        </div>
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
              <Reveal key={item.name} index={i} className="min-w-0">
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
                  <div className="mt-5">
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
              <article
                className={`flex h-full flex-col rounded-2xl border-t-4 bg-white/[0.06] p-6 ${accentTop[item.accent]}`}
              >
                {'logo' in item && item.logo ? (
                  <div className="mb-4 flex h-14 w-fit max-w-full items-center rounded-lg bg-white px-3 py-1.5">
                    <img
                      src={item.logo}
                      alt=""
                      className="max-h-10 max-w-[150px] object-contain object-left"
                    />
                  </div>
                ) : null}
                <p
                  className={`font-display text-[11px] font-bold uppercase tracking-[0.12em] ${
                    item.accent === 'brand' ? 'text-accent' : accentText[item.accent]
                  }`}
                >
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
        className="scroll-mt-20 bg-surface-elevated"
        eyebrow={ecosystem.eyebrow}
        title={ecosystem.title}
        description={ecosystem.lead}
      >
        <div
          role="tablist"
          aria-label="Filter partners by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {ecosystem.filters.map((tab) => {
            const isActive = filter === tab.id
            const count =
              tab.id === 'all'
                ? ecosystem.items.length
                : ecosystem.items.filter((item) => item.track === tab.id)
                    .length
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
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visiblePartners.map((partner, i) => (
              <Reveal key={partner.name} index={i % 3} className="min-w-0 h-full">
                <PartnerCard partner={partner} />
              </Reveal>
            ))}
          </motion.div>
        </AnimatePresence>
      </Section>

      {/* PARTNER WITH US */}
      <Section
        eyebrow={partnerWith.eyebrow}
        title={partnerWith.title}
        description={partnerWith.lead}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partnerWith.items.map((item, i) => (
            <Reveal key={item.title} index={i % 3} className="min-w-0 h-full">
              <article
                className={`h-full rounded-2xl border border-line border-l-4 bg-surface-elevated p-6 ${accentLeft[item.accent]}`}
              >
                <h3 className="font-display text-base font-semibold text-brand">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="pt-4 pb-12 md:pt-8 md:pb-16">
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
              <div className="mt-8 flex flex-wrap justify-center gap-3">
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

type WallItem = (typeof clientsNew.wall.items)[number]
type Partner = (typeof clientsNew.ecosystem.items)[number]

function ClientTile({ item }: { item: WallItem }) {
  const [logoFailed, setLogoFailed] = useState(false)
  const showLogo = 'logo' in item && Boolean(item.logo) && !logoFailed

  return (
    <article className="flex h-full min-h-[7.5rem] flex-col items-center justify-center rounded-2xl border border-line bg-surface-elevated px-4 py-5 text-center transition-[border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-brand/25 hover:shadow-[0_16px_38px_-24px_rgba(54,17,52,0.35)] hover:-translate-y-0.5">
      {showLogo ? (
        <img
          src={item.logo}
          alt=""
          className="mb-3 max-h-12 max-w-[80%] object-contain"
          onError={() => setLogoFailed(true)}
        />
      ) : null}
      <strong className="font-display text-base font-semibold leading-snug text-brand [overflow-wrap:anywhere]">
        {item.name}
      </strong>
      <span
        className={`mt-1.5 font-display text-[11px] font-bold uppercase tracking-[0.08em] ${accentText[item.accent]}`}
      >
        {item.sector}
      </span>
      <span
        aria-hidden="true"
        className={`mt-3 h-0.5 w-8 rounded-full ${accentBar[item.accent]}`}
      />
    </article>
  )
}

function PartnerCard({ partner }: { partner: Partner }) {
  const [logoFailed, setLogoFailed] = useState(false)
  const showLogo = 'logo' in partner && Boolean(partner.logo) && !logoFailed

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-brand/25 hover:shadow-[0_16px_38px_-24px_rgba(54,17,52,0.35)] hover:-translate-y-0.5">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex min-h-11 min-w-0 items-center">
          {showLogo ? (
            <img
              src={partner.logo}
              alt=""
              className="max-h-10 max-w-[150px] object-contain object-left"
              onError={() => setLogoFailed(true)}
            />
          ) : (
            <strong className="font-display text-lg font-semibold text-brand [overflow-wrap:anywhere]">
              {partner.name}
            </strong>
          )}
        </div>
        <span
          className={`inline-flex shrink-0 rounded-md px-2 py-0.5 font-display text-[11px] font-bold uppercase tracking-[0.06em] ${accentBadge[partner.accent]}`}
        >
          {partner.category}
        </span>
      </div>
      {showLogo ? (
        <h3 className="mb-2 font-display text-base font-semibold text-brand">
          {partner.name}
        </h3>
      ) : null}
      <p className="text-sm leading-relaxed text-ink-muted">{partner.body}</p>
      {'location' in partner && partner.location ? (
        <p className="mt-3 font-display text-sm font-semibold text-brand">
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
