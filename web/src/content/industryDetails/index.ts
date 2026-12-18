import { bfsi } from './bfsi'
import { education } from './education'
import { ehs } from './ehs'
import { healthcare } from './healthcare'
import { infra } from './infra'
import { manufacturing } from './manufacturing'
import { renewables } from './renewables'
import { smartcity } from './smartcity'
import { technology } from './technology'
import { utilities } from './utilities'
import type { IndustryDetail } from './types'

export type * from './types'

export const industryDetails: IndustryDetail[] = [
  infra,
  renewables,
  utilities,
  smartcity,
  manufacturing,
  healthcare,
  bfsi,
  education,
  ehs,
  technology,
]

/** Old/legacy slugs (from the PHP site and earlier links) that should land on a detail page. */
export const industrySlugAliases: Record<string, string> = {
  energy: 'renewables',
  utility: 'utilities',
  textile: 'manufacturing',
  insurance: 'bfsi',
  edu: 'education',
  it: 'technology',
}

export function getIndustryDetail(slug: string | undefined) {
  if (!slug) return undefined
  return industryDetails.find((detail) => detail.slug === slug)
}

/** Public URL for a detail page. Technology sits outside /industries, as in the design. */
export function industryDetailPath(slug: string) {
  return slug === 'technology' ? '/technology' : `/industries/${slug}`
}
