import type { ReactNode } from 'react'

type Overlay = 'default' | 'photo'

type Props = {
  title: string
  subtitle?: string
  background?: string
  /** Defaults to StratXG — Advisors/Industries pass their own. */
  eyebrow?: string
  /** Extra hero content (stats, jump links) — stays inside the shared height band. */
  children?: ReactNode
  /** Object-position / opacity tweaks for the background image. */
  imageClassName?: string
  /**
   * default — solid brand wash (About / Clients / Contact)
   * photo — left-weighted wash so faces stay readable (Advisors)
   */
  overlay?: Overlay
}

/** Shared fixed page-banner height — About is the reference; all pages match. */
export const PAGE_HERO_INNER =
  'relative mx-auto flex h-[24rem] w-full max-w-6xl flex-col justify-center px-5 py-10 md:h-[26rem] md:px-8 md:py-12'

export function PageHero({
  title,
  subtitle,
  background,
  eyebrow = 'StratXG',
  children,
  imageClassName = 'opacity-40',
  overlay = 'default',
}: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-brand text-white">
      {background && (
        <img
          src={background}
          alt=""
          width={1600}
          height={600}
          decoding="async"
          loading="eager"
          fetchPriority="low"
          className={`absolute inset-0 h-full w-full object-cover ${imageClassName}`}
        />
      )}
      {overlay === 'photo' ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/88 to-brand/55" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand/25 via-transparent to-brand/70" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-brand/70 via-brand/80 to-brand" />
      )}
      <div className={PAGE_HERO_INNER}>
        <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-4xl md:text-5xl text-balance text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-lg text-white/80 leading-relaxed">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}
