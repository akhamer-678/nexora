import type { LocalizedText } from '@/core/types'

/**
 * NEXORA — Home page domain
 * -----------------------------------------------------------------------------
 * Content owned by the Home experience (social proof + studio facts). Portfolio
 * and services are sourced from their own feature repositories; this module only
 * covers what belongs exclusively to the landing page.
 */

/** A partner / patron shown in the "trusted by" strip. */
export interface ClientLogo {
  readonly id: string
  readonly name: string
  readonly sector: LocalizedText
}

export interface Testimonial {
  readonly id: string
  readonly quote: LocalizedText
  readonly author: string
  readonly role: LocalizedText
  readonly company: string
}

/** A headline studio fact (years, projects, disciplines). */
export interface HomeStat {
  readonly id: string
  readonly value: string
  readonly label: LocalizedText
}

export interface HomeContent {
  readonly clients: readonly ClientLogo[]
  readonly testimonials: readonly Testimonial[]
  readonly stats: readonly HomeStat[]
}

/** Data-access port for Home-page content. */
export interface HomeRepository {
  getContent(): Promise<HomeContent>
}
