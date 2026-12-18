import { Link, Navigate, useParams } from 'react-router-dom'
import {
  getIndustryDetail,
  industryDetailPath,
  industryDetails,
  industrySlugAliases,
  type DetailSection,
  type IndustryDetail,
} from '../content/industryDetails'
import { Seo } from '../components/Seo'
import { DetailBlockView } from '../components/industry/DetailBlocks'
import { detailIcons } from '../components/industry/icons'
import { SmartLink } from '../components/industry/SmartLink'
import { Section } from '../components/ui/Section'

const primaryOnDark =
  'inline-flex items-center justify-center gap-2 rounded-md border border-transparent bg-accent px-7 py-3.5 font-display text-base font-medium tracking-wide text-ink transition-[transform,background-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:bg-accent-dark active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const ghostOnDark =
  'inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-7 py-3.5 font-display text-base font-medium tracking-wide text-white transition-[transform,background-color,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-white hover:bg-white/10 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

type Props = {
  /** Fixed slug for routes outside /industries/:slug (e.g. /technology). */
  slug?: string
}

export function IndustryDetailPage({ slug: fixedSlug }: Props) {
  const params = useParams()
  const slug = fixedSlug ?? params.slug

  const alias = slug ? industrySlugAliases[slug] : undefined
  if (alias) return <Navigate to={industryDetailPath(alias)} replace />

  const detail = getIndustryDetail(slug)
  if (!detail) return <Navigate to="/industries" replace />

  return (
    <div key={detail.slug}>
      <Seo title={detail.seo.title} description={detail.seo.description} path={industryDetailPath(detail.slug)} />
      <DetailHero detail={detail} />
      {detail.sections.map((section, i) => (
        <DetailSectionView key={section.id ?? i} section={section} />
      ))}
      <MoreIndustries current={detail.slug} />
      <DetailCta detail={detail} />
    </div>
  )
}

function DetailHero({ detail }: { detail: IndustryDetail }) {
  const { hero } = detail
  const extra = hero.extra
  const backTo = detail.cardId ? `/industries#${detail.cardId}` : '/industries'

  return (
    <section className="relative isolate overflow-hidden bg-brand text-white">
      {hero.background && (
        <img
          src={hero.background}
          alt=""
          width={1600}
          height={700}
          decoding="async"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/92 to-brand/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-brand/20 via-transparent to-brand/85" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-10 md:px-8 md:pb-20 md:pt-12">
        <nav aria-label="Breadcrumb" className="mb-10 md:mb-12">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-display text-sm text-white/65">
            <li>
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            {detail.slug !== 'technology' && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to={backTo} className="transition-colors hover:text-white">
                    Industries
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white/90">
              {detail.crumb}
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">{hero.eyebrow}</p>
          <h1 className="text-4xl leading-[1.1] text-balance text-white md:text-5xl">{hero.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{hero.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SmartLink to={hero.primary.to} className={primaryOnDark}>
              {hero.primary.label} →
            </SmartLink>
            {hero.secondary && (
              <SmartLink to={hero.secondary.to} className={ghostOnDark}>
                {hero.secondary.label}
              </SmartLink>
            )}
          </div>
        </div>

        {extra?.type === 'jump' && (
          <nav aria-label="On this page" className="mt-12 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {extra.items.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                className="group rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 transition-[background-color,border-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-quart)] hover:border-white/35 hover:bg-white/10 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="block font-display text-xs font-bold tracking-[0.12em] text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="mt-1 block font-display text-[15px] font-semibold text-white">{item.label}</span>
              </a>
            ))}
          </nav>
        )}

        {extra?.type === 'pills' && (
          <ul className="mt-10 flex flex-wrap gap-2">
            {extra.items.map((pill) => (
              <li
                key={pill}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3.5 py-1.5 font-display text-sm font-medium text-white"
              >
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {pill}
              </li>
            ))}
          </ul>
        )}

        {extra?.type === 'icons' && (
          <ul className="mt-12 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {extra.items.map((item) => {
              const Icon = detailIcons[item.icon]
              return (
                <li key={item.label} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5">
                  <span aria-hidden="true" className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-accent">
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                  <span className="font-display text-sm font-semibold text-white">{item.label}</span>
                </li>
              )
            })}
          </ul>
        )}

        {extra?.type === 'pillars' && (
          <ul className="mt-12 grid gap-2.5 sm:grid-cols-3">
            {extra.items.map((item) => (
              <li key={item.tag} className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5">
                <span className="block font-display text-[11px] font-bold uppercase tracking-[0.14em] text-accent">{item.tag}</span>
                <span className="mt-1 block font-display text-[15px] font-semibold text-white">{item.title}</span>
              </li>
            ))}
          </ul>
        )}

        {extra?.type === 'stats' && (
          <div className="mt-10">
            <ul className="flex flex-wrap gap-2">
              {extra.pills.map((pill) => (
                <li key={pill} className="inline-flex items-center rounded-full border border-white/25 px-3.5 py-1.5 font-display text-sm font-medium text-white">
                  {pill}
                </li>
              ))}
            </ul>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 md:grid-cols-4">
              {extra.items.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-white/65">{stat.label}</dt>
                  <dd className="font-display text-3xl font-semibold text-white md:text-4xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  )
}

function DetailSectionView({ section }: { section: DetailSection }) {
  const tone = section.tone ?? 'light'
  const ctx = { dark: tone === 'dark', soft: tone === 'soft', nested: Boolean(section.title) }

  return (
    <Section
      id={section.id}
      dark={ctx.dark}
      eyebrow={section.eyebrow}
      title={section.title}
      description={section.lead}
      className={`scroll-mt-16 ${tone === 'soft' ? 'bg-surface-elevated' : ''}`}
    >
      <div className="grid grid-cols-1 gap-14 md:gap-16">
        {section.blocks.map((block, i) => (
          <DetailBlockView key={i} block={block} ctx={ctx} />
        ))}
      </div>
    </Section>
  )
}

function MoreIndustries({ current }: { current: string }) {
  const others = industryDetails.filter((detail) => detail.slug !== current)

  return (
    <section className="border-t border-line pt-16 md:pt-20">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">
              Explore more
            </p>
            <h2 className="text-2xl text-balance text-ink md:text-3xl">Other industries we transform</h2>
          </div>
          <Link
            to="/industries"
            className="font-display text-sm font-semibold text-brand transition-colors hover:text-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            All industries →
          </Link>
        </div>
        <nav aria-label="Other industries" className="mt-6 flex flex-wrap gap-2">
          {others.map((detail) => (
            <Link
              key={detail.slug}
              to={industryDetailPath(detail.slug)}
              className="inline-flex items-center rounded-full border border-line bg-surface-elevated px-4 py-2 font-display text-sm font-medium text-brand transition-[border-color,color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-quart)] hover:border-brand/40 hover:text-accent-dark active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {detail.crumb}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}

function DetailCta({ detail }: { detail: IndustryDetail }) {
  const { cta } = detail
  return (
    <section className="pt-12 pb-12 md:pt-16 md:pb-16">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-brand px-8 py-12 text-center text-white md:px-14 md:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-accent/12 blur-2xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl text-balance md:text-4xl">{cta.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/70">{cta.body}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <SmartLink to={cta.primary.to} className={primaryOnDark}>
                {cta.primary.label} →
              </SmartLink>
              {cta.secondary && (
                <SmartLink to={cta.secondary.to} className={ghostOnDark}>
                  {cta.secondary.label}
                </SmartLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
