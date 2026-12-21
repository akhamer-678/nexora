import type { Dictionary } from '@/core/i18n/types'

/**
 * NEXORA — Navigation model.
 * -----------------------------------------------------------------------------
 * Routes are stored locale-less. Labels are resolved from the active dictionary
 * via `NavKey`, so there is exactly one place a translation lives.
 */

export type NavKey = keyof Dictionary['nav']

/** Canonical, locale-less application routes. */
export const ROUTES = {
  home: '/',
  projects: '/projects',
  services: '/services',
  consultation: '/consultation',
  about: '/about',
  journal: '/journal',
} as const satisfies Record<NavKey, string>

export interface NavEntry {
  readonly key: NavKey
  readonly href: string
}

const toEntry = (key: NavKey): NavEntry => ({ key, href: ROUTES[key] })

/** Order used by the desktop header and the full-screen mobile drawer. */
export const primaryNav: readonly NavEntry[] = (
  ['home', 'projects', 'services', 'about', 'journal', 'consultation'] as const
).map(toEntry)

/** The single, persistent primary call-to-action. */
export const primaryCta: NavEntry = toEntry('consultation')

export interface FooterGroup {
  readonly labelKey: Extract<keyof Dictionary['footer'], 'explore' | 'studio'>
  readonly items: readonly NavEntry[]
}

export const footerNav: readonly FooterGroup[] = [
  {
    labelKey: 'explore',
    items: [toEntry('projects'), toEntry('services'), toEntry('journal')],
  },
  {
    labelKey: 'studio',
    items: [toEntry('about'), toEntry('consultation')],
  },
]
