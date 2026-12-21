import type { Locale } from '@/core/types'
import type { Dictionary } from './types'
import { en } from './dictionaries/en'
import { ar } from './dictionaries/ar'

const dictionaries: Record<Locale, Dictionary> = { en, ar }

/** Returns the typed dictionary for a locale. Synchronous — dictionaries are static. */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}

/** Runtime guard for the `[locale]` route segment. */
export function hasLocale(value: string): value is Locale {
  return value in dictionaries
}

export type { Dictionary }
