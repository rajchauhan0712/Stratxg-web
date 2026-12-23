import { useEffect, useId, useRef, useState } from 'react'
import { CirclePlay, ExternalLink, VolumeX, X } from 'lucide-react'
import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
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
  const [activeVideo, setActiveVideo] = useState<string | null>(null)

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
          {platforms.items.map((item, i) =>
            'video' in item ? (
              <Reveal
                key={item.name}
                index={i % 3}
                className={`relative min-w-0 ${activeVideo === item.name ? 'z-30' : 'z-20'}`}
              >
                <PlatformVideoCard
                  onVisibleChange={(visible) =>
                    setActiveVideo((current) =>
                      visible
                        ? item.name
                        : current === item.name
                          ? null
                          : current,
                    )
                  }
                  name={item.name}
                  body={item.body}
                  video={item.video}
                  videoLabel={item.videoLabel}
                  dotClass={i % 2 === 0 ? 'bg-accent' : 'bg-brand'}
                />
              </Reveal>
            ) : (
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
            ),
          )}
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
        <div className="grid gap-6 md:grid-cols-2">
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

const OPEN_DELAY_MS = 200
const CLOSE_DELAY_MS = 160
const POPOVER_MAX_WIDTH_PX = 448
const VIEWPORT_GUTTER_PX = 20
// Approximate popover height; below this much room above the card it opens downward.
const POPOVER_SPACE_PX = 340

type PopoverPlacement = {
  side: 'top' | 'bottom'
  offsetX: number
  width: number
  originX: number
}

type PlatformVideoCardProps = {
  name: string
  body: string
  video: string
  videoLabel: string
  dotClass: string
  onVisibleChange: (visible: boolean) => void
}

function PlatformVideoCard({
  onVisibleChange,
  name,
  body,
  video,
  videoLabel,
  dotClass,
}: PlatformVideoCardProps) {
  const reduced = usePrefersReducedMotion()
  const popoverId = useId()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const timerRef = useRef<number | undefined>(undefined)
  const [open, setOpen] = useState(false)
  // Kept true through the exit animation; while false the popover is display:none
  // so its stale position can't widen the page.
  const [rendered, setRendered] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [muted, setMuted] = useState(false)
  const [placement, setPlacement] = useState<PopoverPlacement>({
    side: 'top',
    offsetX: 0,
    width: POPOVER_MAX_WIDTH_PX,
    originX: POPOVER_MAX_WIDTH_PX / 2,
  })

  const clearTimer = () => window.clearTimeout(timerRef.current)

  const show = () => {
    clearTimer()
    const rect = wrapperRef.current?.getBoundingClientRect()
    if (rect) {
      const viewport = document.documentElement.clientWidth
      const width = Math.min(
        POPOVER_MAX_WIDTH_PX,
        viewport - VIEWPORT_GUTTER_PX * 2,
      )
      const centredLeft = rect.left + rect.width / 2 - width / 2
      const left = Math.min(
        Math.max(centredLeft, VIEWPORT_GUTTER_PX),
        viewport - VIEWPORT_GUTTER_PX - width,
      )
      setPlacement({
        side: rect.top < POPOVER_SPACE_PX ? 'bottom' : 'top',
        offsetX: left - rect.left,
        width,
        originX: rect.left + rect.width / 2 - left,
      })
    }
    setLoaded(true)
    setRendered(true)
    onVisibleChange(true)
    setOpen(true)
  }

  const hide = () => {
    clearTimer()
    setOpen(false)
  }

  const unmute = () => {
    const el = videoRef.current
    if (!el) return
    el.muted = false
    setMuted(false)
    el.play().catch(() => {})
  }

  // Browsers only allow audible autoplay after the visitor has clicked or tapped
  // the page; a bare hover is not enough, so fall back to muted playback.
  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    if (!open) {
      el.pause()
      return
    }
    let cancelled = false
    el.muted = false
    el.play()
      .then(() => {
        if (!cancelled) setMuted(false)
      })
      .catch((err: DOMException) => {
        if (cancelled || err.name !== 'NotAllowedError') return
        el.muted = true
        setMuted(true)
        el.play().catch(() => {})
      })
    return () => {
      cancelled = true
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      triggerRef.current?.focus()
    }
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  // Landscape video in a portrait phone's fullscreen is letterboxed to a sliver;
  // rotate to landscape while fullscreen where the browser allows it (Android).
  useEffect(() => {
    const orientation = screen.orientation as ScreenOrientation & {
      lock?: (o: 'landscape') => Promise<void>
    }
    const onFullscreenChange = () => {
      const el = videoRef.current
      if (!el || !orientation?.lock) return
      if (document.fullscreenElement === el) {
        if (el.videoWidth > el.videoHeight) {
          orientation.lock('landscape').catch(() => {})
        }
      } else {
        orientation.unlock?.()
      }
    }
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () =>
      document.removeEventListener('fullscreenchange', onFullscreenChange)
  }, [])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const { side, offsetX, width, originX } = placement
  const shift = reduced ? 0 : side === 'top' ? 6 : -6

  return (
    <div
      ref={wrapperRef}
      className="relative h-full"
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return
        setLoaded(true)
        clearTimer()
        if (!open) timerRef.current = window.setTimeout(show, OPEN_DELAY_MS)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return
        clearTimer()
        timerRef.current = window.setTimeout(hide, CLOSE_DELAY_MS)
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={popoverId}
        onClick={() => (open ? unmute() : show())}
        className="group flex h-full w-full items-start gap-4 rounded-xl border border-line bg-surface-elevated p-5 text-left transition-[border-color,background-color,transform] duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:border-brand/25 hover:bg-white active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span
          aria-hidden="true"
          className={`mt-2 size-2.5 shrink-0 rounded-full ${dotClass}`}
        />
        <span className="min-w-0 text-sm text-ink-muted">
          <strong className="block font-display text-base font-semibold text-brand [overflow-wrap:anywhere]">
            {name}
          </strong>
          {body}
          <span className="mt-2 flex items-center gap-1.5 font-display text-xs font-semibold text-accent-dark transition-colors duration-[var(--duration-fast)] group-hover:text-brand">
            <CirclePlay size={14} aria-hidden="true" />
            {videoLabel}
          </span>
        </span>
      </button>

      <div
        className={`absolute z-30 ${side === 'top' ? 'bottom-full pb-3' : 'top-full pt-3'} ${open ? '' : 'pointer-events-none'} ${rendered ? '' : 'hidden'}`}
        style={{ left: offsetX, width }}
      >
        <motion.div
          id={popoverId}
          role="group"
          aria-label={`${name} video`}
          initial={{ opacity: 0, scale: 0.96, y: shift, visibility: 'hidden' }}
          animate={
            open
              ? {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  visibility: 'visible',
                  transition: { duration: 0.2, ease: [0.25, 1, 0.5, 1] },
                }
              : {
                  opacity: 0,
                  scale: reduced ? 1 : 0.96,
                  y: shift,
                  transition: { duration: 0.15, ease: [0.25, 1, 0.5, 1] },
                  transitionEnd: { visibility: 'hidden' },
                }
          }
          onAnimationComplete={() => {
            if (open) return
            setRendered(false)
            onVisibleChange(false)
          }}
          style={{
            transformOrigin: `${originX}px ${side === 'top' ? '100%' : '0%'}`,
          }}
          className="overflow-hidden rounded-2xl border border-line bg-surface-elevated shadow-[0_24px_60px_-28px_rgba(54,17,52,0.55)]"
        >
          <div className="relative aspect-video bg-brand">
            {loaded && (
              <video
                ref={videoRef}
                src={video}
                preload="metadata"
                playsInline
                controls
                onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
                className="size-full bg-black object-contain"
              />
            )}
            {open && muted && (
              <button
                type="button"
                onClick={unmute}
                className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 font-display text-xs font-semibold text-white backdrop-blur-sm transition-[background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-quart)] hover:bg-black/75 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <VolumeX size={14} aria-hidden="true" />
                Tap for sound
              </button>
            )}
          </div>
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <p className="min-w-0 text-sm text-ink-muted">
              <strong className="font-display font-semibold text-brand">
                {name}
              </strong>{' '}
              · {body}
            </p>
            <button
              type="button"
              aria-label="Close video"
              onClick={() => {
                hide()
                triggerRef.current?.focus()
              }}
              className="grid size-8 shrink-0 place-items-center rounded-full text-ink-muted transition-[background-color,color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-quart)] hover:bg-brand/10 hover:text-brand active:scale-[0.95] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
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
