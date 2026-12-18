import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ArrowRight, Check, Info } from 'lucide-react'
import type {
  DetailAccent,
  DetailBlock,
  DetailIntro,
  DetailItem,
} from '../../content/industryDetails'
import { Reveal } from '../ui/Reveal'
import { detailIcons } from './icons'
import { SmartLink } from './SmartLink'

/** Rendering context inherited from the enclosing section. */
export type BlockCtx = {
  dark: boolean
  /** Section background is white (cards sit on the warm surface tone instead). */
  soft: boolean
  /** The section already has an h2, so block-level titles drop to h3. */
  nested: boolean
}

const ACCENT_CYCLE: DetailAccent[] = ['brand', 'accent', 'brandSoft', 'accentDark']
const accentAt = (i: number, explicit?: DetailAccent) =>
  explicit ?? ACCENT_CYCLE[i % ACCENT_CYCLE.length]

const fill = {
  light: { brand: 'bg-brand', accent: 'bg-accent', brandSoft: 'bg-brand-soft', accentDark: 'bg-accent-dark' },
  dark: { brand: 'bg-white/75', accent: 'bg-accent', brandSoft: 'bg-white/45', accentDark: 'bg-accent-dark' },
} as const

const borderTop = {
  light: { brand: 'border-t-brand', accent: 'border-t-accent', brandSoft: 'border-t-brand-soft', accentDark: 'border-t-accent-dark' },
  dark: { brand: 'border-t-white/70', accent: 'border-t-accent', brandSoft: 'border-t-white/40', accentDark: 'border-t-accent-dark' },
} as const

const borderLeft = {
  light: { brand: 'border-l-brand', accent: 'border-l-accent', brandSoft: 'border-l-brand-soft', accentDark: 'border-l-accent-dark' },
  dark: { brand: 'border-l-white/70', accent: 'border-l-accent', brandSoft: 'border-l-white/40', accentDark: 'border-l-accent-dark' },
} as const

const tagText = {
  light: { brand: 'text-brand', accent: 'text-accent-dark', brandSoft: 'text-brand-soft', accentDark: 'text-accent-dark' },
  dark: { brand: 'text-white/70', accent: 'text-accent', brandSoft: 'text-white/60', accentDark: 'text-accent' },
} as const

/** Numbered markers: green markers carry dark ink for contrast. */
const marker = {
  light: { brand: 'bg-brand text-white', accent: 'bg-accent text-ink', brandSoft: 'bg-brand-soft text-white', accentDark: 'bg-accent-dark text-white' },
  dark: { brand: 'bg-white text-brand', accent: 'bg-accent text-ink', brandSoft: 'bg-white/80 text-brand', accentDark: 'bg-accent-dark text-white' },
} as const

const mode = (ctx: BlockCtx) => (ctx.dark ? 'dark' : 'light')

const surface = (ctx: BlockCtx) =>
  ctx.dark
    ? 'border-white/10 bg-white/[0.06]'
    : ctx.soft
      ? 'border-line bg-surface'
      : 'border-line bg-surface-elevated'

const titleText = (ctx: BlockCtx) => (ctx.dark ? 'text-white' : 'text-brand')
const bodyText = (ctx: BlockCtx) => (ctx.dark ? 'text-white/70' : 'text-ink-muted')
const eyebrowText = (ctx: BlockCtx) => (ctx.dark ? 'text-accent' : 'text-accent-dark')

const eyebrowBase = 'font-display text-xs font-semibold uppercase tracking-[0.18em]'
const tagBase = 'font-display text-[11px] font-bold uppercase tracking-[0.12em]'

const linkClass = (ctx: BlockCtx) =>
  `inline-flex items-center gap-1 font-display text-sm font-semibold transition-colors duration-[var(--duration-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
    ctx.dark ? 'text-accent hover:text-white' : 'text-brand hover:text-accent-dark'
  }`

const gridCols = {
  1: '',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
  5: 'sm:grid-cols-2 lg:grid-cols-5',
} as const

function BlockHeading({ ctx, children }: { ctx: BlockCtx; children: ReactNode }) {
  return (
    <h3 className={`mb-6 font-display text-2xl font-semibold text-balance ${ctx.dark ? 'text-white' : 'text-ink'}`}>
      {children}
    </h3>
  )
}

function DotList({ items, ctx, accent }: { items: string[]; ctx: BlockCtx; accent: DetailAccent }) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item} className={`relative pl-[18px] text-sm leading-snug ${ctx.dark ? 'text-white/85' : 'text-ink'}`}>
          <span aria-hidden="true" className={`absolute left-0 top-1.5 size-1.5 rounded-full ${fill[mode(ctx)][accent]}`} />
          {item}
        </li>
      ))}
    </ul>
  )
}

/* ---------------------------------------------------------------- cards */

function ItemCard({ item, index, ctx, variant }: { item: DetailItem; index: number; ctx: BlockCtx; variant: string }) {
  const m = mode(ctx)
  const accent = accentAt(index, item.accent)
  const Icon = item.icon ? detailIcons[item.icon] : null

  const variantClass =
    variant === 'top'
      ? `border-t-4 ${borderTop[m][accent]}`
      : variant === 'left'
        ? `border-l-4 ${borderLeft[m][accent]}`
        : ''

  return (
    <article
      className={`relative flex h-full flex-col rounded-2xl border p-6 ${surface(ctx)} ${variantClass} ${
        item.featured ? (ctx.dark ? 'ring-1 ring-accent/60' : 'ring-1 ring-accent') : ''
      }`}
    >
      {item.featured && (
        <span className={`absolute right-5 top-5 rounded-full bg-accent px-2.5 py-0.5 ${tagBase} text-ink`}>
          Featured
        </span>
      )}
      {variant === 'bar' && (
        <span aria-hidden="true" className={`mb-4 block h-1 w-7 rounded-full ${fill[m][accent]}`} />
      )}
      {Icon && (
        <span
          aria-hidden="true"
          className={`mb-4 inline-flex size-11 items-center justify-center rounded-xl ${
            ctx.dark ? 'bg-white/10 text-accent' : 'bg-brand/[0.07] text-brand'
          }`}
        >
          <Icon size={22} strokeWidth={1.75} />
        </span>
      )}
      {item.tag && <p className={`mb-2 ${tagBase} ${tagText[m][accent]}`}>{item.tag}</p>}
      <h3 className={`font-display text-lg font-semibold leading-snug text-balance ${titleText(ctx)}`}>{item.title}</h3>
      {item.body && <p className={`mt-2 text-sm leading-relaxed ${bodyText(ctx)}`}>{item.body}</p>}
      {item.list && (
        <div className="mt-4">
          <DotList items={item.list} ctx={ctx} accent={accent} />
        </div>
      )}
      {item.link && (
        <div className="mt-auto pt-5">
          <SmartLink to={item.link.to} className={linkClass(ctx)}>
            {item.link.label} →
          </SmartLink>
        </div>
      )}
    </article>
  )
}

function Cards({ block, ctx }: { block: Extract<DetailBlock, { type: 'cards' }>; ctx: BlockCtx }) {
  const { items, cols = 3, variant = 'plain', heading } = block
  return (
    <div>
      {heading && <BlockHeading ctx={ctx}>{heading}</BlockHeading>}
      <div className={`grid gap-4 ${gridCols[cols]}`}>
        {items.map((item, i) => (
          <Reveal key={`${i}-${item.title}`} index={i % 3} className="min-w-0 h-full">
            <ItemCard item={item} index={i} ctx={ctx} variant={variant} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- steps */

const stepCols: Record<number, string> = {
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
  6: 'lg:grid-cols-6',
}

function Steps({ block, ctx }: { block: Extract<DetailBlock, { type: 'steps' }>; ctx: BlockCtx }) {
  const { items, layout = 'row', heading, intro } = block
  const m = mode(ctx)

  const header = (heading || intro) && (
    <div className="mb-8 max-w-3xl">
      {heading && (
        <h3 className={`font-display text-2xl font-semibold text-balance ${ctx.dark ? 'text-white' : 'text-ink'}`}>{heading}</h3>
      )}
      {intro && <p className={`mt-3 leading-relaxed ${bodyText(ctx)}`}>{intro}</p>}
    </div>
  )

  if (layout === 'list') {
    return (
      <div>
        {header}
        <ol className={`grid gap-3 ${items.length > 6 ? 'md:grid-cols-2' : ''}`}>
          {items.map((step, i) => (
            <li key={step.title} className={`flex gap-4 rounded-xl border p-4 md:p-5 ${surface(ctx)}`}>
              <span
                aria-hidden="true"
                className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold ${marker[m][accentAt(i)]}`}
              >
                {i + 1}
              </span>
              <div className="min-w-0 self-center">
                <p className={`font-display font-semibold leading-snug ${titleText(ctx)}`}>{step.title}</p>
                {step.body && <p className={`mt-1 text-sm leading-relaxed ${bodyText(ctx)}`}>{step.body}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    )
  }

  return (
    <div>
      {header}
      <ol className={`grid gap-x-6 gap-y-10 sm:grid-cols-2 ${stepCols[items.length] ?? 'lg:grid-cols-4'}`}>
        {items.map((step, i) => (
          <li key={step.title} className="relative text-center">
            {i < items.length - 1 && (
              <span
                aria-hidden="true"
                className={`absolute top-5 hidden h-px lg:block ${ctx.dark ? 'bg-white/20' : 'bg-line'}`}
                style={{ left: 'calc(50% + 1.75rem)', right: 'calc(-50% + 1.75rem)' }}
              />
            )}
            <span
              aria-hidden="true"
              className={`mx-auto mb-4 inline-flex size-10 items-center justify-center rounded-full font-display text-sm font-bold ${marker[m][accentAt(i)]}`}
            >
              {i + 1}
            </span>
            <h3 className={`font-display text-lg font-semibold ${titleText(ctx)}`}>{step.title}</h3>
            {step.body && <p className={`mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed ${bodyText(ctx)}`}>{step.body}</p>}
            {step.list && (
              <ul className="mt-3 grid gap-1.5">
                {step.list.map((li) => (
                  <li key={li} className={`text-sm leading-snug ${bodyText(ctx)}`}>
                    {li}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ---------------------------------------------------------------- small primitives */

function Checks({ items, cols = 1, ctx, accent = 'accent' }: { items: string[]; cols?: 1 | 2; ctx: BlockCtx; accent?: DetailAccent }) {
  const m = mode(ctx)
  return (
    <ul className={`grid gap-2.5 ${cols === 2 ? 'sm:grid-cols-2' : ''}`}>
      {items.map((item) => (
        <li
          key={item}
          className={`flex gap-3 rounded-xl px-4 py-3 text-[15px] leading-snug ${
            ctx.dark ? 'bg-white/[0.06] text-white/90' : ctx.soft ? 'bg-surface text-ink' : 'bg-surface-elevated text-ink'
          }`}
        >
          <span
            aria-hidden="true"
            className={`mt-0.5 inline-flex size-[18px] shrink-0 items-center justify-center rounded-full ${marker[m][accent]}`}
          >
            <Check size={12} strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

function Tiles({ items, cols = 2, ctx }: { items: { title: string; body: string }[]; cols?: 1 | 2; ctx: BlockCtx }) {
  return (
    <div className={`grid gap-3 ${cols === 2 ? 'sm:grid-cols-2' : ''}`}>
      {items.map((tile) => (
        <div key={tile.title} className={`rounded-xl border p-4 ${surface(ctx)}`}>
          <p className={`font-display text-[15px] font-semibold leading-snug ${titleText(ctx)}`}>{tile.title}</p>
          <p className={`mt-1 text-sm leading-relaxed ${bodyText(ctx)}`}>{tile.body}</p>
        </div>
      ))}
    </div>
  )
}

function Chips({ block, ctx }: { block: Extract<DetailBlock, { type: 'chips' }>; ctx: BlockCtx }) {
  const { items, heading, label, variant = 'pill' } = block

  const pill = `inline-flex items-center rounded-full border px-3.5 py-1.5 font-display text-sm font-medium ${
    ctx.dark ? 'border-white/25 text-white' : `${ctx.soft ? 'bg-surface' : 'bg-surface-elevated'} border-line text-brand`
  }`
  const pillLink = `${pill} transition-[border-color,color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-quart)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
    ctx.dark ? 'hover:border-white/60' : 'hover:border-brand/40 hover:text-accent-dark'
  }`
  const tile = `rounded-lg border px-4 py-3 font-display text-sm font-semibold ${surface(ctx)} ${titleText(ctx)}`

  return (
    <div>
      {heading && <BlockHeading ctx={ctx}>{heading}</BlockHeading>}
      {label && <p className={`mb-3 ${tagBase} ${ctx.dark ? 'text-white/60' : 'text-ink-muted'}`}>{label}</p>}
      <div className={variant === 'tile' ? 'grid gap-2.5 sm:grid-cols-2' : 'flex flex-wrap gap-2'}>
        {items.map((item) =>
          typeof item === 'string' ? (
            <span key={item} className={variant === 'tile' ? tile : pill}>
              {item}
            </span>
          ) : (
            <SmartLink key={item.label} to={item.to} className={pillLink}>
              {item.label}
            </SmartLink>
          ),
        )}
      </div>
    </div>
  )
}

function InfoBox({ title, items, ctx }: { title: string; items: string[]; ctx: BlockCtx }) {
  return (
    <aside className={`flex gap-4 rounded-2xl border border-l-4 border-l-accent p-5 md:p-6 ${surface(ctx)}`}>
      <Info aria-hidden="true" size={20} className={`mt-0.5 shrink-0 ${ctx.dark ? 'text-accent' : 'text-accent-dark'}`} />
      <div>
        <p className={`font-display font-semibold ${titleText(ctx)}`}>{title}</p>
        {items.length === 1 ? (
          <p className={`mt-1 text-sm leading-relaxed ${bodyText(ctx)}`}>{items[0]}</p>
        ) : (
          <ul className={`mt-2 grid list-disc gap-1.5 pl-4 text-sm leading-relaxed ${bodyText(ctx)}`}>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  )
}

/* ---------------------------------------------------------------- intro (left column of feature rows) */

function Intro({ intro, ctx }: { intro: DetailIntro; ctx: BlockCtx }) {
  const Heading = ctx.nested ? 'h3' : 'h2'
  return (
    <div className="min-w-0">
      {intro.eyebrow && <p className={`mb-3 ${eyebrowBase} ${eyebrowText(ctx)}`}>{intro.eyebrow}</p>}
      {intro.title && (
        <Heading
          className={`text-balance ${ctx.nested ? 'text-2xl' : 'text-3xl md:text-4xl'} ${ctx.dark ? 'text-white' : 'text-ink'}`}
        >
          {intro.title}
        </Heading>
      )}
      {intro.lead && <p className={`mt-4 text-lg leading-relaxed ${ctx.dark ? 'text-white/80' : 'text-ink-muted'}`}>{intro.lead}</p>}
      {intro.paragraphs?.map((p) => (
        <p key={p} className={`mt-4 leading-relaxed ${bodyText(ctx)}`}>
          {p}
        </p>
      ))}
      {intro.chips && (
        <div className="mt-6">
          <Chips block={{ type: 'chips', items: intro.chips }} ctx={ctx} />
        </div>
      )}
      {intro.link && (
        <div className="mt-6">
          <SmartLink to={intro.link.to} className={linkClass(ctx)}>
            {intro.link.label} →
          </SmartLink>
        </div>
      )}
    </div>
  )
}

/* ---------------------------------------------------------------- tabs */

function Tabs({ block, ctx }: { block: Extract<DetailBlock, { type: 'tabs' }>; ctx: BlockCtx }) {
  const { items } = block
  const [active, setActive] = useState(0)
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.slice(1)
      const index = items.findIndex((tab) => tab.id === id)
      if (index >= 0) setActive(index)
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [items])

  const focusTab = (index: number) => {
    const next = (index + items.length) % items.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowRight') focusTab(active + 1)
    else if (event.key === 'ArrowLeft') focusTab(active - 1)
    else if (event.key === 'Home') focusTab(0)
    else if (event.key === 'End') focusTab(items.length - 1)
    else return
    event.preventDefault()
  }

  const tab = items[active]
  const accent = accentAt(active)
  const m = mode(ctx)

  return (
    <div>
      <div
        role="tablist"
        aria-label="Choose a segment"
        className={`mb-6 flex gap-1 overflow-x-auto rounded-xl border p-1 ${surface(ctx)}`}
      >
        {items.map((item, i) => {
          const selected = i === active
          return (
            <button
              key={item.label}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              id={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={`shrink-0 scroll-mt-28 rounded-lg px-4 py-2.5 font-display text-sm font-medium whitespace-nowrap transition-[background-color,color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-quart)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:flex-1 ${
                selected
                  ? 'bg-brand text-white'
                  : 'text-ink-muted hover:bg-brand/[0.05] hover:text-brand'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-label={tab.label}
        className={`rounded-2xl border border-t-4 p-6 md:p-9 ${surface(ctx)} ${borderTop[m][accent]}`}
      >
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <div>
            <p className={`mb-2 ${tagBase} ${tagText[m][accent]}`}>{tab.tag}</p>
            <h3 className={`font-display text-2xl font-semibold text-balance ${titleText(ctx)}`}>{tab.title}</h3>
            <p className={`mt-3 leading-relaxed ${bodyText(ctx)}`}>{tab.body}</p>
          </div>
          {tab.quote && (
            <p className={`border-l-2 pl-4 font-display text-base leading-relaxed ${ctx.dark ? 'border-accent text-white/85' : 'border-accent text-ink'}`}>
              {tab.quote}
            </p>
          )}
        </div>
        <div className="mt-8">
          {tab.items && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {tab.items.map((item) => (
                <div
                  key={item.title}
                  className={`rounded-xl p-4 ${ctx.dark ? 'bg-white/[0.06]' : ctx.soft ? 'bg-surface-elevated' : 'bg-surface'}`}
                >
                  <p className={`font-display text-[15px] font-semibold leading-snug ${titleText(ctx)}`}>{item.title}</p>
                  <p className={`mt-1 text-sm leading-relaxed ${bodyText(ctx)}`}>{item.body}</p>
                </div>
              ))}
            </div>
          )}
          {tab.checks && <Checks items={tab.checks} cols={2} ctx={{ ...ctx, soft: !ctx.soft }} accent={accent} />}
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- split */

function Split({ block, ctx }: { block: Extract<DetailBlock, { type: 'split' }>; ctx: BlockCtx }) {
  const { items, variant = 'card' } = block
  const m = mode(ctx)

  if (variant === 'pillar') {
    const pillarCtx: BlockCtx = { dark: true, soft: false, nested: true }
    return (
      <div className="grid gap-5 lg:grid-cols-2">
        {items.map((item, i) => (
          <Reveal key={item.title} index={i} className="min-w-0 h-full">
            <article
              className={`relative flex h-full flex-col overflow-hidden rounded-2xl p-7 text-white md:p-9 ${i % 2 === 0 ? 'bg-brand' : 'bg-brand-soft'}`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/10 blur-2xl"
              />
              <h3 className="relative font-display text-2xl font-semibold text-balance text-white">{item.title}</h3>
              {item.body && <p className="relative mt-3 leading-relaxed text-white/75">{item.body}</p>}
              {item.list && (
                <div className="relative mt-6">
                  <DotList items={item.list} ctx={pillarCtx} accent="accent" />
                </div>
              )}
              {item.link && (
                <div className="relative mt-auto pt-7">
                  <SmartLink to={item.link.to} className={linkClass(pillarCtx)}>
                    {item.link.label} →
                  </SmartLink>
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {items.map((item, i) => {
        const accent = accentAt(i, item.accent)
        return (
          <Reveal key={item.title} index={i} className="min-w-0 h-full">
            <article className={`flex h-full flex-col rounded-2xl border border-t-4 p-7 md:p-8 ${surface(ctx)} ${borderTop[m][accent]}`}>
              {item.tag && <p className={`mb-2 ${tagBase} ${tagText[m][accent]}`}>{item.tag}</p>}
              <h3 className={`font-display text-xl font-semibold text-balance ${titleText(ctx)}`}>{item.title}</h3>
              {item.body && <p className={`mt-3 leading-relaxed ${bodyText(ctx)}`}>{item.body}</p>}
              {item.list && (
                <div className="mt-6">
                  <Checks items={item.list} ctx={{ ...ctx, soft: !ctx.soft }} accent={accent} />
                </div>
              )}
              {item.link && (
                <div className="mt-auto pt-6">
                  <SmartLink to={item.link.to} className={linkClass(ctx)}>
                    {item.link.label} →
                  </SmartLink>
                </div>
              )}
            </article>
          </Reveal>
        )
      })}
    </div>
  )
}

/* ---------------------------------------------------------------- illustrative mocks */

function CommandScreen({ items }: { items: { tag: string; title: string; body: string }[] }) {
  return (
    <div aria-hidden="true" className="rounded-2xl border border-white/12 bg-ink/40 p-4 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] md:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/25" />
          <span className="size-2.5 rounded-full bg-white/25" />
          <span className="size-2.5 rounded-full bg-white/25" />
        </div>
        <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          <span className="size-1.5 rounded-full bg-accent" />
          Live
        </span>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {items.map((tile, i) => (
          <div key={tile.title} className={`rounded-xl border-l-4 bg-white/[0.06] p-3.5 ${borderLeft.dark[accentAt(i)]}`}>
            <p className={`${tagBase} ${tagText.dark[accentAt(i)]}`}>{tile.tag}</p>
            <p className="mt-1 font-display text-sm font-semibold text-white">{tile.title}</p>
            <p className="mt-0.5 text-xs text-white/60">{tile.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function PermitMock({ block }: { block: Extract<DetailBlock, { type: 'permit' }> }) {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[20rem] rounded-[2.25rem] border-[10px] border-ink/70 bg-surface-elevated p-5 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.65)]">
      <div className="flex items-center justify-between border-b border-line pb-3 font-display text-xs">
        <span className="font-bold text-brand">{block.app}</span>
        <span className="text-ink-muted">{block.ref}</span>
      </div>
      <p className="mt-4 font-display text-lg font-semibold text-ink">{block.title}</p>
      <p className="text-xs text-ink-muted">{block.sub}</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {block.readings.map((r) => (
          <div key={r.label} className="rounded-lg bg-accent/12 px-3 py-2">
            <p className="text-[11px] text-ink-muted">{r.label}</p>
            <p className="font-display text-xs font-semibold text-accent-dark">{r.value}</p>
          </div>
        ))}
      </div>
      <ul className="mt-4 grid gap-2">
        {block.checks.map((c) => (
          <li key={c} className="flex items-start gap-2 text-xs leading-snug text-ink">
            <span className="mt-px inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
              <Check size={10} strokeWidth={3} />
            </span>
            {c}
          </li>
        ))}
      </ul>
      <p className="mt-5 rounded-full bg-red-600 py-2.5 text-center font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
        {block.badge}
      </p>
    </div>
  )
}

function LotTracker({ block, ctx }: { block: Extract<DetailBlock, { type: 'lot' }>; ctx: BlockCtx }) {
  return (
    <div className={`rounded-2xl border p-6 md:p-9 ${surface(ctx)}`}>
      <h3 className={`font-display text-2xl font-semibold ${titleText(ctx)}`}>{block.title}</h3>
      <p className={`mt-2 leading-relaxed ${bodyText(ctx)}`}>{block.body}</p>

      <ol className="mt-8 grid grid-cols-4 gap-x-2 gap-y-6 lg:grid-cols-8">
        {block.stages.map((stage, i) => {
          const state = i < block.active ? 'done' : i === block.active ? 'active' : 'todo'
          return (
            <li key={stage} className="relative text-center" aria-current={state === 'active' ? 'step' : undefined}>
              {i < block.stages.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute top-4 hidden h-0.5 lg:block ${i < block.active ? 'bg-brand' : 'bg-line'}`}
                  style={{ left: 'calc(50% + 1.25rem)', right: 'calc(-50% + 1.25rem)' }}
                />
              )}
              <span
                className={`mx-auto inline-flex size-8 items-center justify-center rounded-full font-display text-xs font-bold ${
                  state === 'done'
                    ? 'bg-brand text-white'
                    : state === 'active'
                      ? 'bg-accent text-ink ring-4 ring-accent/25'
                      : 'border border-line bg-surface-elevated text-ink-muted'
                }`}
              >
                {i + 1}
              </span>
              <p className={`mt-2 font-display text-xs font-semibold leading-tight ${state === 'todo' ? 'text-ink-muted' : 'text-brand'}`}>
                {stage}
              </p>
            </li>
          )
        })}
      </ol>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="rounded-xl bg-brand p-5 text-white">
          <p className="font-display font-semibold">{block.card.title}</p>
          <ul className="mt-3 grid gap-1.5 text-sm">
            {block.card.lines.map((line) => (
              <li key={line.text} className="flex items-center gap-2 text-white/85">
                <span aria-hidden="true" className={`size-1.5 rounded-full ${line.warn ? 'bg-amber-400' : 'bg-accent'}`} />
                {line.text}
              </li>
            ))}
          </ul>
        </div>
        <Chips block={{ type: 'chips', label: 'Built for', items: block.categories }} ctx={ctx} />
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- dispatcher */

export function DetailBlockView({ block, ctx }: { block: DetailBlock; ctx: BlockCtx }) {
  const m = mode(ctx)

  switch (block.type) {
    case 'cards':
      return <Cards block={block} ctx={ctx} />

    case 'steps':
      return <Steps block={block} ctx={ctx} />

    case 'rows':
      return (
        <div>
          {block.items.map((row, i) => {
            const accent = accentAt(i)
            return (
              <div
                key={row.title}
                id={row.id}
                className={`grid scroll-mt-24 grid-cols-1 gap-8 py-10 lg:grid-cols-2 lg:gap-14 lg:py-12 ${
                  i === 0 ? 'pt-0 lg:pt-0' : `border-t ${ctx.dark ? 'border-white/12' : 'border-line'}`
                }`}
              >
                <div className="min-w-0">
                  <p className={`mb-3 ${tagBase} ${tagText[m][accent]}`}>{row.num}</p>
                  <h3 className={`font-display text-2xl font-semibold text-balance md:text-[1.75rem] ${titleText(ctx)}`}>{row.title}</h3>
                  {row.paragraphs.map((p) => (
                    <p key={p} className={`mt-4 leading-relaxed ${bodyText(ctx)}`}>
                      {p}
                    </p>
                  ))}
                  {row.chips && (
                    <div className="mt-6">
                      <Chips block={{ type: 'chips', items: row.chips }} ctx={ctx} />
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <DetailBlockView block={row.aside} ctx={{ ...ctx, nested: true }} />
                </div>
              </div>
            )
          })}
        </div>
      )

    case 'tabs':
      return <Tabs block={block} ctx={ctx} />

    case 'split':
      return <Split block={block} ctx={ctx} />

    case 'feature':
      return (
        <div className={`grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14 ${block.aside.type === 'permit' || block.aside.type === 'screen' ? 'lg:items-center' : 'lg:items-start'}`}>
          <div className={block.reverse ? 'lg:order-2' : ''}>
            <Intro intro={block.intro} ctx={ctx} />
          </div>
          <div className="min-w-0">
            <DetailBlockView block={block.aside} ctx={{ ...ctx, nested: true }} />
          </div>
        </div>
      )

    case 'columns': {
      const Heading = ctx.nested ? 'h3' : 'h2'
      return (
        <div className={`grid grid-cols-1 gap-12 ${block.items.length > 1 ? 'lg:grid-cols-2 lg:gap-14' : ''}`}>
          {block.items.map((col, i) => (
            <div key={col.title ?? i} className="min-w-0">
              {col.eyebrow && <p className={`mb-3 ${eyebrowBase} ${eyebrowText(ctx)}`}>{col.eyebrow}</p>}
              {col.title && (
                <Heading className={`text-balance ${ctx.nested ? 'text-2xl' : 'text-3xl md:text-4xl'} ${ctx.dark ? 'text-white' : 'text-ink'}`}>
                  {col.title}
                </Heading>
              )}
              {col.body && <p className={`mt-4 leading-relaxed ${bodyText(ctx)}`}>{col.body}</p>}
              <div className={`grid grid-cols-1 gap-6 ${col.title || col.body ? 'mt-6' : ''}`}>
                {col.blocks.map((child, j) => (
                  <DetailBlockView key={j} block={child} ctx={{ ...ctx, nested: true }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )
    }

    case 'chips':
      return <Chips block={block} ctx={ctx} />

    case 'checks':
      return <Checks items={block.items} cols={block.cols} ctx={ctx} />

    case 'tiles':
      return <Tiles items={block.items} cols={block.cols} ctx={ctx} />

    case 'layers':
      return (
        <div>
          <div className="grid gap-2.5">
            {block.items.map((layer) => (
              <div key={layer.label} className={`grid overflow-hidden rounded-xl border sm:grid-cols-[8.5rem_1fr] ${surface(ctx)}`}>
                <span className="bg-brand px-4 py-3 font-display text-sm font-semibold text-white">{layer.label}</span>
                <span className={`px-4 py-3 text-sm ${ctx.dark ? 'text-white/85' : 'text-ink'}`}>{layer.body}</span>
              </div>
            ))}
          </div>
          {block.note && <p className={`mt-3 text-sm ${bodyText(ctx)}`}>{block.note}</p>}
        </div>
      )

    case 'framework':
      return (
        <div className="grid gap-4">
          {block.items.map((layer, i) => {
            const accent = accentAt(i)
            return (
              <Reveal key={layer.title} index={i}>
                <div className={`grid gap-5 rounded-2xl border border-l-4 p-5 md:p-6 lg:grid-cols-[13rem_1fr] lg:items-center ${surface(ctx)} ${borderLeft[m][accent]}`}>
                  <div>
                    <p className={`${tagBase} ${tagText[m][accent]}`}>{layer.label}</p>
                    <p className={`mt-1 font-display text-lg font-semibold leading-snug ${titleText(ctx)}`}>{layer.title}</p>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
                    {layer.items.map((item) => (
                      <div key={item.title} className={`rounded-xl p-3.5 ${ctx.dark ? 'bg-white/[0.06]' : 'bg-surface'}`}>
                        <p className={`font-display text-sm font-semibold ${titleText(ctx)}`}>{item.title}</p>
                        <p className={`mt-0.5 text-xs leading-relaxed ${bodyText(ctx)}`}>{item.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      )

    case 'people':
      return (
        <div className={`flex flex-col gap-5 rounded-2xl border p-5 md:flex-row md:items-center md:p-6 ${surface(ctx)}`}>
          <div className="grid flex-1 gap-4">
            {block.body && <p className={`text-sm leading-relaxed ${bodyText(ctx)}`}>{block.body}</p>}
            {block.items.map((person, i) => (
              <div key={person.name} className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full font-display text-base font-bold ${marker[m][accentAt(i)]}`}
                >
                  {person.initials}
                </span>
                <div className="min-w-0">
                  <p className={`font-display font-semibold ${titleText(ctx)}`}>{person.name}</p>
                  <p className={`text-sm leading-snug ${bodyText(ctx)}`}>{person.role}</p>
                </div>
              </div>
            ))}
          </div>
          {block.link && (
            <SmartLink to={block.link.to} className={`${linkClass(ctx)} shrink-0 self-start md:self-center`}>
              {block.link.label} →
            </SmartLink>
          )}
        </div>
      )

    case 'info':
      return <InfoBox title={block.title} items={block.items} ctx={ctx} />

    case 'note':
      return (
        <p className={`border-t pt-5 text-sm leading-relaxed ${ctx.dark ? 'border-white/12 text-white/60' : 'border-line text-ink-muted'}`}>
          {block.text}
        </p>
      )

    case 'video':
      return (
        <div className="aspect-video overflow-hidden rounded-2xl border border-line bg-ink/5">
          <iframe
            src={block.src}
            title={block.title}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      )

    case 'flow':
      return (
        <div className={`flex flex-wrap items-center gap-2.5 rounded-2xl border px-5 py-4 ${surface(ctx)}`}>
          <span className={`mr-1 font-display text-sm font-semibold ${titleText(ctx)}`}>{block.label}:</span>
          {block.items.map((step, i) => (
            <span key={step} className="inline-flex items-center gap-2.5">
              <span
                className={`rounded-full px-3.5 py-1.5 font-display text-sm font-medium ${
                  ctx.dark ? 'bg-white/10 text-white' : 'bg-brand/[0.06] text-brand'
                }`}
              >
                {step}
              </span>
              {i < block.items.length - 1 && (
                <ArrowRight aria-hidden="true" size={16} className={ctx.dark ? 'text-accent' : 'text-accent-dark'} />
              )}
            </span>
          ))}
        </div>
      )

    case 'screen':
      return <CommandScreen items={block.items} />

    case 'permit':
      return <PermitMock block={block} />

    case 'lot':
      return <LotTracker block={block} ctx={ctx} />
  }
}
