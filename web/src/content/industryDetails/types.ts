export type DetailAccent = 'brand' | 'accent' | 'brandSoft' | 'accentDark'

export type DetailTone = 'light' | 'soft' | 'dark'

/** `to` may be an internal route (/contact), an in-page anchor (#solutions) or an external URL. */
export type DetailLink = { label: string; to: string }

export type DetailIcon =
  | 'droplet'
  | 'zap'
  | 'flame'
  | 'trash'
  | 'grid'
  | 'phone'
  | 'card'
  | 'shield'
  | 'car'
  | 'pin'
  | 'database'
  | 'target'
  | 'height'
  | 'lock'
  | 'shovel'
  | 'crane'
  | 'search'
  | 'crosshair'
  | 'trendDown'
  | 'bell'
  | 'fileCheck'
  | 'briefcase'
  | 'cloud'
  | 'building'
  | 'activity'
  | 'cpu'
  | 'graduation'
  | 'sparkles'
  | 'chart'
  | 'compass'
  | 'monitor'
  | 'panels'
  | 'play'
  | 'languages'

export type DetailItem = {
  title: string
  body?: string
  tag?: string
  list?: string[]
  icon?: DetailIcon
  link?: DetailLink
  accent?: DetailAccent
  featured?: boolean
}

export type DetailStep = { title: string; body?: string; list?: string[] }

export type DetailRow = {
  id?: string
  num: string
  title: string
  paragraphs: string[]
  chips?: string[]
  aside: DetailBlock
}

export type DetailTab = {
  /** Optional hash target: linking to #id selects this tab. */
  id?: string
  label: string
  tag: string
  title: string
  body: string
  quote?: string
  checks?: string[]
  items?: { title: string; body: string }[]
}

export type DetailColumn = {
  eyebrow?: string
  title?: string
  body?: string
  blocks: DetailBlock[]
}

export type DetailIntro = {
  eyebrow?: string
  title?: string
  lead?: string
  paragraphs?: string[]
  chips?: string[]
  link?: DetailLink
}

export type DetailBlock =
  | {
      type: 'cards'
      items: DetailItem[]
      cols?: 1 | 2 | 3 | 4 | 5
      variant?: 'bar' | 'top' | 'left' | 'icon' | 'plain'
      heading?: string
    }
  | {
      type: 'steps'
      items: DetailStep[]
      layout?: 'row' | 'list'
      heading?: string
      intro?: string
    }
  | { type: 'rows'; items: DetailRow[] }
  | { type: 'tabs'; items: DetailTab[] }
  | { type: 'split'; items: DetailItem[]; variant?: 'card' | 'pillar' }
  | { type: 'feature'; intro: DetailIntro; aside: DetailBlock; reverse?: boolean }
  | { type: 'columns'; items: DetailColumn[] }
  | {
      type: 'chips'
      items: (string | DetailLink)[]
      heading?: string
      label?: string
      variant?: 'pill' | 'tile'
    }
  | { type: 'checks'; items: string[]; cols?: 1 | 2 }
  | { type: 'tiles'; items: { title: string; body: string }[]; cols?: 1 | 2 }
  | { type: 'layers'; items: { label: string; body: string }[]; note?: string }
  | {
      type: 'framework'
      items: { label: string; title: string; items: { title: string; body: string }[] }[]
    }
  | { type: 'people'; heading?: string; body?: string; items: { initials: string; name: string; role: string }[]; link?: DetailLink }
  | { type: 'info'; title: string; items: string[] }
  | { type: 'note'; text: string }
  | { type: 'video'; src: string; title: string }
  | { type: 'flow'; label: string; items: string[] }
  | { type: 'screen'; items: { tag: string; title: string; body: string }[] }
  | {
      type: 'permit'
      app: string
      ref: string
      title: string
      sub: string
      readings: { label: string; value: string }[]
      checks: string[]
      badge: string
    }
  | {
      type: 'lot'
      title: string
      body: string
      stages: string[]
      active: number
      card: { title: string; lines: { text: string; warn?: boolean }[] }
      categories: string[]
    }

export type DetailSection = {
  id?: string
  tone?: DetailTone
  eyebrow?: string
  title?: string
  lead?: string
  blocks: DetailBlock[]
}

export type DetailHeroExtra =
  | { type: 'jump'; items: { label: string; href: string }[] }
  | { type: 'pills'; items: string[] }
  | { type: 'icons'; items: { label: string; icon: DetailIcon }[] }
  | { type: 'pillars'; items: { tag: string; title: string }[] }
  | { type: 'stats'; pills: string[]; items: { value: string; label: string }[] }

export type IndustryDetail = {
  slug: string
  /** Matches the card id on /industries so breadcrumbs and "back" links land on the right card. */
  cardId?: string
  crumb: string
  seo: { title: string; description: string }
  hero: {
    eyebrow: string
    title: string
    lead: string
    background?: string
    primary: DetailLink
    secondary?: DetailLink
    extra?: DetailHeroExtra
  }
  sections: DetailSection[]
  cta: { title: string; body: string; primary: DetailLink; secondary?: DetailLink }
}
