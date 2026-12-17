import {
  Award,
  BadgeCheck,
  Building2,
  Check,
  CircleDollarSign,
  LayoutGrid,
  Leaf,
  Scale,
  Shield,
  Smartphone,
  TrendingUp,
} from 'lucide-react'
import { venturecap, type VentureAccent } from '../content/venturecap'
import { pageSeo } from '../content/seo'
import { Seo } from '../components/Seo'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'

const eyebrowLight =
  'font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark mb-3'

const accentTop: Record<VentureAccent, string> = {
  brand: 'border-t-brand',
  accent: 'border-t-accent',
  brandSoft: 'border-t-brand-soft',
  accentDark: 'border-t-accent-dark',
}

const accentLeft: Record<VentureAccent, string> = {
  brand: 'border-l-brand',
  accent: 'border-l-accent',
  brandSoft: 'border-l-brand-soft',
  accentDark: 'border-l-accent-dark',
}

const accentFill: Record<VentureAccent, string> = {
  brand: 'bg-brand',
  accent: 'bg-accent',
  brandSoft: 'bg-brand-soft',
  accentDark: 'bg-accent-dark',
}

const accentText: Record<VentureAccent, string> = {
  brand: 'text-brand',
  accent: 'text-accent-dark',
  brandSoft: 'text-brand-soft',
  accentDark: 'text-accent-dark',
}

const accentDot: Record<VentureAccent, string> = {
  brand: 'bg-brand',
  accent: 'bg-accent',
  brandSoft: 'bg-brand-soft',
  accentDark: 'bg-accent-dark',
}

const serviceIcons = {
  grid: LayoutGrid,
  funding: CircleDollarSign,
  shield: Shield,
  scale: TrendingUp,
  leaf: Leaf,
  digital: Smartphone,
  industry: Building2,
  legal: Scale,
  execution: BadgeCheck,
  quality: Award,
} as const

const ghostOnDark =
  'inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-5 py-2.5 font-display text-sm font-medium tracking-wide text-white transition-[transform,background-color,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-white hover:bg-white/10 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export function VentureCapPage() {
  const seo = pageSeo.venturecap
  const {
    pageTitle,
    stages,
    who,
    barriers,
    philosophy,
    services,
    journey,
    network,
    proof,
    models,
    apply,
  } = venturecap

  return (
    <>
      <Seo title={seo.title} description={seo.description} path={seo.path} />

      <section className="relative isolate overflow-hidden bg-brand text-white">
        <img
          src={pageTitle.background}
          alt=""
          width={1600}
          height={700}
          decoding="async"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[center_40%] opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/90 to-brand/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand/20 via-transparent to-brand/80" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-accent/15 blur-3xl"
        />

        <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-end px-5 pb-0 pt-14 md:px-8 md:pt-16">
          <div className="max-w-3xl pb-8 md:pb-10">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
              {pageTitle.eyebrow}
            </p>
            <h1 className="text-4xl md:text-5xl text-balance text-white leading-[1.1]">
              {pageTitle.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
              {pageTitle.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#apply"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-transparent bg-accent px-7 py-3.5 font-display text-base font-medium tracking-wide text-ink transition-[transform,background-color,color,border-color,opacity] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:bg-accent-dark active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Request a growth diagnostic →
              </a>
              <a href="#services" className={`${ghostOnDark} px-7 py-3.5 text-base`}>
                How we help
              </a>
            </div>
          </div>

          <ol className="grid grid-cols-2 gap-px border-t border-white/15 sm:grid-cols-5">
            {stages.map((stage, i) => (
              <li key={stage.label} className="py-4 pr-4 sm:py-5 sm:pr-5">
                <span className="mb-2 block h-1.5 overflow-hidden rounded-full bg-white/15">
                  <span
                    className="block h-full rounded-full bg-accent"
                    style={{ width: `${((i + 1) / stages.length) * 100}%` }}
                  />
                </span>
                <p className="font-display text-sm font-semibold text-white">
                  {stage.label}
                </p>
                <p className="mt-0.5 text-sm text-white/65 leading-snug">
                  {stage.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section>
        <header className="mb-10 max-w-3xl">
          <p className={eyebrowLight}>{who.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl text-balance text-ink">{who.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">{who.lead}</p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {who.items.map((item, i) => (
            <Reveal key={item.title} index={i % 3} className="min-w-0 h-full">
              <article
                className={`h-full rounded-2xl border border-line border-t-4 bg-surface-elevated p-6 ${accentTop[item.accent]}`}
              >
                <h3 className="font-display text-lg font-semibold text-brand">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        className="bg-surface-elevated"
        eyebrow={barriers.eyebrow}
        title={barriers.title}
        description={barriers.lead}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {barriers.items.map((item, i) => (
            <Reveal key={item.barrier} index={i % 3} className="min-w-0">
              <article className="grid overflow-hidden rounded-2xl border border-line bg-surface sm:grid-cols-2">
                <div className="border-b border-line bg-brand/[0.04] p-5 sm:border-b-0 sm:border-r">
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-brand">
                    Barrier
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-brand">
                    {item.barrier}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {item.barrierBody}
                  </p>
                </div>
                <div className="p-5">
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-accent-dark">
                    How we help
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-brand">
                    {item.help}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {item.helpBody}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section dark eyebrow={philosophy.eyebrow} title={philosophy.title}>
        <div className="grid gap-5 lg:grid-cols-2">
          {philosophy.items.map((item, i) => (
            <Reveal key={item.title} index={i} className="min-w-0 h-full">
              <article
                className={`h-full rounded-2xl border border-white/10 border-t-4 bg-white/[0.06] p-7 ${accentTop[item.accent]}`}
              >
                <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-accent">
                  {item.kicker}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {item.body}
                </p>
                <ul className="mt-5 grid gap-2.5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="relative pl-5 text-sm leading-relaxed text-white"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-1.5 size-2 rounded-full ${accentDot[item.accent]}`}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        id="services"
        className="scroll-mt-20"
        eyebrow={services.eyebrow}
        title={services.title}
        description={services.lead}
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((item, i) => {
            const Icon = serviceIcons[item.icon]
            return (
              <Reveal key={item.title} index={i % 3} className="min-w-0 h-full">
                <article className="flex h-full flex-col rounded-2xl border border-line bg-surface-elevated p-6 transition-[border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-brand/25 hover:shadow-[0_16px_38px_-24px_rgba(54,17,52,0.35)] hover:-translate-y-0.5">
                  <span
                    className={`mb-4 grid size-12 place-items-center rounded-xl text-white ${accentFill[item.accent]} ${
                      item.accent === 'accent' ? 'text-ink' : ''
                    }`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-brand">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {item.body}
                  </p>
                  <ul className="mt-4 grid gap-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-4 text-sm leading-snug text-ink"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 top-1.5 size-1.5 rounded-full ${accentDot[item.accent]}`}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Section>

      <Section
        className="bg-surface-elevated"
        eyebrow={journey.eyebrow}
        title={journey.title}
      >
        <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[22px] right-[10%] left-[10%] hidden h-0.5 bg-line lg:block"
          />
          {journey.items.map((item, i) => (
            <li key={item.title} className="relative min-w-0 text-center">
              <Reveal index={i % 3}>
                <span
                  className={`relative z-10 mx-auto grid size-11 place-items-center rounded-full font-display text-sm font-bold text-white ring-4 ring-surface-elevated ${accentFill[item.accent]} ${
                    item.accent === 'accent' ? 'text-ink' : ''
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-brand">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow={network.eyebrow}
        title={network.title}
        description={network.lead}
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {network.items.map((item, i) => {
            const Icon = serviceIcons[item.icon]
            return (
              <Reveal key={item.title} index={i % 3} className="min-w-0 h-full">
                <article className="flex h-full flex-col items-center rounded-2xl border border-line bg-surface-elevated px-3 py-6 text-center">
                  <span
                    className={`mb-3 grid size-12 place-items-center rounded-full text-white ${accentFill[item.accent]} ${
                      item.accent === 'accent' ? 'text-ink' : ''
                    }`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <strong className="font-display text-sm font-semibold text-brand">
                    {item.title}
                  </strong>
                  <span className="mt-1 text-sm text-ink-muted">{item.body}</span>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Section>

      <Section
        dark
        eyebrow={proof.eyebrow}
        title={proof.title}
        description={proof.lead}
      >
        <div className="grid gap-5 md:grid-cols-3">
          {proof.items.map((item, i) => (
            <Reveal key={item.title} index={i} className="min-w-0 h-full">
              <article
                className={`h-full rounded-2xl border-l-4 bg-white/[0.06] p-6 ${accentLeft[item.accent]}`}
              >
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
                  {item.kicker}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow={models.eyebrow} title={models.title}>
        <div className="grid gap-5 lg:grid-cols-3">
          {models.items.map((item, i) => (
            <Reveal key={item.title} index={i} className="min-w-0 h-full">
              <article
                className={`flex h-full flex-col rounded-2xl bg-surface-elevated p-7 ${
                  item.featured
                    ? 'border-2 border-accent shadow-[0_16px_38px_-24px_rgba(132,186,63,0.45)]'
                    : 'border border-line'
                }`}
              >
                <p
                  className={`font-display text-[11px] font-bold uppercase tracking-[0.12em] ${accentText[item.accent]}`}
                >
                  {item.kicker}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-brand">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
                <ul className="mt-5 mb-6 grid gap-2.5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-snug text-ink"
                    >
                      <span
                        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-white ${accentFill[item.accent]} ${
                          item.accent === 'accent' ? 'text-ink' : ''
                        }`}
                      >
                        <Check size={12} aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <a
                  href="#apply"
                  className="mt-auto inline-flex items-center gap-1 self-start font-display text-sm font-semibold text-brand transition-colors duration-[var(--duration-fast)] hover:text-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {item.cta} →
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <section id="apply" className="scroll-mt-20 pt-4 pb-12 md:pt-8 md:pb-16">
        <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-brand px-8 py-12 text-white md:px-12 md:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-accent/12 blur-2xl"
            />
            <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
              <div className="min-w-0">
                <h2 className="text-3xl md:text-4xl text-balance">{apply.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-white/70">
                  {apply.body}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button to={apply.primary.to} variant="onDark" size="lg">
                    {apply.primary.label} →
                  </Button>
                  <a
                    href={apply.secondary.href}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-7 py-3.5 font-display text-base font-medium tracking-wide text-white transition-[transform,background-color,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-white hover:bg-white/10 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {apply.secondary.label}
                  </a>
                </div>
              </div>
              <ol className="grid gap-3">
                {apply.steps.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3.5 text-sm text-white"
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent font-display text-sm font-bold text-ink tabular-nums">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-muted">
            {apply.disclaimer}
          </p>
        </div>
      </section>
    </>
  )
}
