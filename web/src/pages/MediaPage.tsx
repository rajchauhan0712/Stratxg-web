import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ImageIcon } from 'lucide-react'
import {
  categoryAccent,
  media,
  type FeaturedItem,
  type MediaAccent,
  type MediaCategoryId,
  type MediaFilterId,
  type NewsItem,
} from '../content/media'
import { pageSeo } from '../content/seo'
import { Seo } from '../components/Seo'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const accentBadge: Record<MediaAccent, string> = {
  brand: 'bg-brand text-white',
  accent: 'bg-accent text-ink',
  brandSoft: 'bg-brand-soft text-white',
  accentDark: 'bg-accent-dark text-white',
}

const accentBorder: Record<MediaAccent, string> = {
  brand: 'border-l-brand',
  accent: 'border-l-accent',
  brandSoft: 'border-l-brand-soft',
  accentDark: 'border-l-accent-dark',
}

const placeholderChip =
  'rounded px-1 font-display text-[13px] font-medium text-brand bg-brand/[0.08]'

export function MediaPage() {
  const seo = pageSeo.media
  const { pageTitle, featured, archive, years, press } = media
  const [filter, setFilter] = useState<MediaFilterId>('all')
  const reduced = usePrefersReducedMotion()

  const allItems = useMemo(
    () => years.flatMap((y) => y.items),
    [years],
  )

  const filterCount = (id: MediaFilterId) =>
    id === 'all'
      ? allItems.length
      : allItems.filter((item) => item.category === id).length

  const visibleYears = useMemo(() => {
    return years
      .map((year) => ({
        ...year,
        items:
          filter === 'all'
            ? year.items
            : year.items.filter((item) => item.category === filter),
      }))
      .filter((year) => year.items.length > 0)
  }, [years, filter])

  const largeFeature = featured.items.find((item) => item.size === 'large')
  const sideFeatures = featured.items.filter((item) => item.size === 'small')

  return (
    <>
      <Seo title={seo.title} description={seo.description} path={seo.path} />

      <PageHero
        title={pageTitle.title}
        subtitle={pageTitle.subtitle}
        background={pageTitle.background}
        eyebrow={pageTitle.eyebrow}
      />

      {/* FEATURED */}
      <Section eyebrow={featured.eyebrow} title={featured.title}>
        <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr] lg:gap-6">
          {largeFeature && (
            <Reveal>
              <FeaturedCard item={largeFeature} />
            </Reveal>
          )}
          <div className="grid gap-5 lg:gap-6">
            {sideFeatures.map((item, i) => (
              <Reveal key={item.id} index={(i + 1) % 3}>
                <FeaturedCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ARCHIVE */}
      <Section
        eyebrow={archive.eyebrow}
        title={archive.title}
        className="bg-surface-elevated"
      >
        <div
          role="tablist"
          aria-label="Filter news by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {archive.filters.map((tab) => {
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
            className="space-y-10"
          >
            {visibleYears.map((year) => (
              <div key={year.year}>
                <div className="mb-4 flex items-center gap-4">
                  <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-brand">
                    {year.year}
                  </h3>
                  <div className="h-px flex-1 bg-line" aria-hidden="true" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {year.items.map((item) => (
                    <NewsCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </Section>

      {/* PRESS */}
      <section className="pt-16 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-brand px-8 py-12 text-white md:px-12 md:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-accent/12 blur-2xl"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14">
              <div>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-3">
                  {press.eyebrow}
                </p>
                <h2 className="text-3xl md:text-4xl text-balance">
                  {press.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-white/70">
                  {press.body}
                </p>
              </div>
              <div className="grid gap-3">
                {press.links.map((link) => {
                  const className =
                    'group flex items-center justify-between gap-4 rounded-xl border border-white/20 px-5 py-4 font-display text-sm font-medium text-white transition-[background-color,border-color,transform] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-white/40 hover:bg-white/10 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

                  const arrow = (
                    <span
                      aria-hidden="true"
                      className="text-accent transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  )

                  if ('to' in link) {
                    return (
                      <Link key={link.label} to={link.to} className={className}>
                        <span>{link.label}</span>
                        {arrow}
                      </Link>
                    )
                  }

                  return (
                    <a key={link.label} href={link.href} className={className}>
                      <span>{link.label}</span>
                      {arrow}
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function CategoryBadge({
  category,
  label,
}: {
  category: MediaCategoryId
  label: string
}) {
  return (
    <span
      className={`inline-block rounded-md px-2.5 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.06em] ${accentBadge[categoryAccent[category]]}`}
    >
      {label}
    </span>
  )
}

function FeaturedCard({ item }: { item: FeaturedItem }) {
  const isLarge = item.size === 'large'

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface-elevated transition-[border-color,transform] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-brand/25">
      <div
        className={`relative grid place-items-center border-b border-line bg-[repeating-linear-gradient(45deg,#f0ebe4,#f0ebe4_14px,#e8e2da_14px,#e8e2da_28px)] ${
          isLarge ? 'aspect-[16/9]' : 'aspect-[16/7]'
        }`}
      >
        <div className="mx-4 rounded-xl border-2 border-dashed border-brand/20 bg-white/80 px-5 py-4 text-center">
          <ImageIcon
            aria-hidden="true"
            className="mx-auto mb-2 size-7 text-ink-muted/50"
            strokeWidth={1.5}
          />
          <p className="font-display text-sm font-semibold text-ink-muted">
            {item.imageHint}
          </p>
          <p className="mt-0.5 text-xs text-ink-muted/70">{item.imageSizeHint}</p>
        </div>
      </div>

      <div className={`flex flex-1 flex-col ${isLarge ? 'p-6 md:p-7' : 'p-5'}`}>
        <div className="mb-3 flex flex-wrap items-center gap-2.5 text-sm text-ink-muted">
          <CategoryBadge category={item.category} label={item.categoryLabel} />
          <span className={placeholderChip}>{item.datePlaceholder}</span>
          {item.venuePlaceholder && (
            <span className={placeholderChip}>{item.venuePlaceholder}</span>
          )}
        </div>
        <h3
          className={`font-display font-semibold text-brand text-balance ${
            isLarge ? 'text-xl md:text-2xl' : 'text-lg'
          }`}
        >
          <span className={placeholderChip}>{item.headlinePlaceholder}</span>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted md:text-[15px]">
          <span className={placeholderChip}>{item.bodyPlaceholder}</span>
        </p>
        {item.href && (
          <a
            href={item.href}
            className="mt-auto pt-5 font-display text-sm font-semibold text-brand transition-colors duration-[var(--duration-fast)] hover:text-accent-dark"
          >
            Read more →
          </a>
        )}
      </div>
    </article>
  )
}

function NewsCard({ item }: { item: NewsItem }) {
  const accent = categoryAccent[item.category]

  return (
    <article
      className={`rounded-xl border border-line border-l-4 bg-surface p-5 transition-[border-color,background-color,transform] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-brand/20 hover:bg-white active:scale-[0.995] ${accentBorder[accent]}`}
    >
      <div className="mb-2.5 flex flex-wrap items-center gap-2.5 text-sm text-ink-muted">
        <CategoryBadge category={item.category} label={item.categoryLabel} />
        <time dateTime={item.date}>{item.date}</time>
      </div>
      <h3 className="font-display text-[17px] font-semibold leading-snug text-brand text-balance">
        {item.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
    </article>
  )
}
