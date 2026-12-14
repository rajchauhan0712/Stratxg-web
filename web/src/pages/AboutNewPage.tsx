import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { about } from '../content/about'
import { aboutNew } from '../content/aboutNew'
import { pageSeo } from '../content/seo'
import { site } from '../content/site'
import { Seo } from '../components/Seo'
import { Button } from '../components/ui/Button'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'

const eyebrowLight =
  'font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark mb-3'

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

export function AboutNewPage() {
  const { story, capabilities, platforms, credo, trust, leaders, why, cta } =
    aboutNew
  const seo = pageSeo.about

  return (
    <>
      <Seo title={seo.title} description={seo.description} path={seo.path} />

      {/* HERO — same hero as the current /about page */}
      <PageHero
        title={about.pageTitle.title}
        subtitle={about.pageTitle.subtitle}
        background={about.pageTitle.background}
      />

      {/* STORY — right card is vertically centred against the text column on desktop */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14 items-start lg:items-center">
          <div className="min-w-0">
            <p className={eyebrowLight}>{story.eyebrow}</p>
            <h2 className="text-3xl md:text-4xl text-balance text-ink mb-6">
              {story.title}
            </h2>
            <p className="text-lg leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
              {story.lead}
            </p>
            <div className="mt-4 space-y-4 leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
              {story.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <Reveal className="min-w-0">
            <aside className="rounded-2xl border border-line border-l-4 border-l-accent bg-surface-elevated p-6 md:p-8">
              <h3 className="font-display text-xl font-semibold text-brand mb-5">
                {story.twin.title}
              </h3>
              <div className="grid gap-4">
                {story.twin.items.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-line bg-surface p-5"
                  >
                    <h4 className="font-display font-semibold text-brand mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </Reveal>
        </div>
      </Section>

      {/* CAPABILITIES — 3 + 2 layout so long titles don't get cramped */}
      <Section
        eyebrow={capabilities.eyebrow}
        title={capabilities.title}
        className="bg-surface-elevated"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {capabilities.items.map((item, i) => (
            <Reveal
              key={item.title}
              index={i % 3}
              className={`min-w-0 ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${
                i === capabilities.items.length - 1 ? 'sm:col-span-2' : ''
              }`}
            >
              <article className="h-full rounded-2xl border border-line bg-surface p-6">
                <div
                  className="mb-5 grid size-11 shrink-0 place-items-center rounded-xl bg-accent/15 font-display text-base font-bold tabular-nums text-brand ring-1 ring-inset ring-accent/30"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug text-brand mb-2 [overflow-wrap:anywhere]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* PLATFORMS */}
      <Section>
        <header className="mb-10 max-w-3xl">
          <p className={eyebrowLight}>{platforms.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl text-balance text-ink">
            {platforms.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            {platforms.lead}
          </p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.items.map((item, i) => (
            <Reveal key={item.name} index={i % 3} className="min-w-0">
              <div className="flex h-full items-start gap-4 rounded-xl border border-line bg-surface-elevated p-5">
                <span
                  aria-hidden="true"
                  className={`mt-2 size-2.5 shrink-0 rounded-full ${
                    i % 2 === 0 ? 'bg-accent' : 'bg-brand'
                  }`}
                />
                <p className="min-w-0 text-sm text-ink-muted">
                  <strong className="block font-display text-base font-semibold text-brand [overflow-wrap:anywhere]">
                    {item.name}
                  </strong>
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CREDO / VISION / MISSION */}
      <Section dark eyebrow={credo.eyebrow} title={credo.title}>
        <ul className="-mt-4 mb-10 flex flex-wrap gap-3">
          {credo.values.map((value) => (
            <li
              key={value}
              className="rounded-full border border-white/25 px-5 py-2.5 font-display text-sm font-medium text-white"
            >
              {value}
            </li>
          ))}
        </ul>
        <div className="grid gap-5 md:grid-cols-3">
          {credo.cards.map((card, i) => (
            <Reveal key={card.title} index={i} className="min-w-0">
              <article className="h-full rounded-2xl border-t-4 border-accent bg-white/[0.06] p-6">
                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  {card.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* PARTNERSHIPS & RECOGNITIONS */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14 items-start">
          <div className="min-w-0">
            <p className={eyebrowLight}>{trust.eyebrow}</p>
            <h2 className="text-3xl md:text-4xl text-balance text-ink mb-6">
              {trust.title}
            </h2>
            <p className="text-lg leading-relaxed text-ink-muted">
              {trust.lead}
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">{trust.body}</p>
          </div>

          <div className="min-w-0">
            <p className={eyebrowLight}>{trust.recognitions.eyebrow}</p>
            <h3 className="font-display text-2xl font-semibold text-brand mb-5">
              {trust.recognitions.title}
            </h3>
            <ul className="grid gap-3">
              {trust.recognitions.items.map((item, i) => (
                <li key={item}>
                  <Reveal index={Math.min(i, 2)}>
                    <div className="flex gap-3 rounded-xl border border-line bg-surface-elevated px-4 py-3.5 text-sm leading-relaxed text-ink">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-2 shrink-0 rounded-full bg-accent"
                      />
                      <span className="min-w-0 [overflow-wrap:anywhere]">
                        {item}
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* LEADERSHIP */}
      <Section
        eyebrow={leaders.eyebrow}
        title={leaders.title}
        className="bg-surface-elevated"
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {leaders.people.map((person, i) => (
            <Reveal key={person.name} index={i} className="min-w-0">
              <LeaderCard person={person} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* WHY STRATXG */}
      <Section eyebrow={why.eyebrow} title={why.title}>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {why.items.map((item, i) => (
            <Reveal key={item.title} index={i % 3} className="min-w-0">
              <article className="flex h-full gap-4 rounded-2xl border border-line bg-surface-elevated p-6">
                <b
                  aria-hidden="true"
                  className="font-display text-3xl font-bold leading-none tabular-nums text-accent-dark shrink-0"
                >
                  {String(i + 1).padStart(2, '0')}
                </b>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold leading-snug text-brand mb-1.5 [overflow-wrap:anywhere]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {item.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-brand px-8 py-12 text-white md:px-14 md:py-14">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 size-56 rounded-full bg-accent/12 blur-2xl"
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
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-7 py-3.5 font-display text-base font-medium tracking-wide text-white transition-[transform,background-color,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-white hover:bg-white/10 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {cta.secondary.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

type Person = (typeof aboutNew.leaders.people)[number]

function LeaderCard({ person }: { person: Person }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 md:p-7">
      <div className="mb-5 flex items-center gap-4">
        {imageFailed ? (
          <div
            aria-hidden="true"
            className="grid size-20 shrink-0 place-items-center rounded-full bg-brand font-display text-xl font-bold text-white"
          >
            {initialsOf(person.name)}
          </div>
        ) : (
          <img
            src={person.image}
            alt={person.name}
            width={80}
            height={80}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="size-20 shrink-0 rounded-full border-2 border-accent/60 object-cover object-top"
          />
        )}
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold leading-tight text-brand [overflow-wrap:anywhere]">
            {person.name}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-accent-dark">
            {person.role}
          </p>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-ink-muted">{person.bio}</p>
      <a
        href={person.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${person.name} on LinkedIn`}
        className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 font-display text-sm font-semibold text-brand transition-colors duration-[var(--duration-fast)] hover:text-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        LinkedIn
        <ExternalLink size={14} aria-hidden="true" />
      </a>
    </article>
  )
}
