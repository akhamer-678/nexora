import type { Direction, Locale } from '@/core/types'

/**
 * NEXORA — Localization configuration
 * -----------------------------------------------------------------------------
 * The site is served under a sub-path locale segment (`/en`, `/ar`). A root-layout
 * nested at `app/[locale]/layout.tsx` owns `<html lang dir>`, so every route is
 * statically generated per locale and gets crawlable, language-specific URLs.
 */

export const locales = ['en', 'ar'] as const satisfies readonly Locale[]

export const defaultLocale: Locale = 'en'

export const localeDirections: Record<Locale, Direction> = {
  en: 'ltr',
  ar: 'rtl',
}

export interface LocaleMeta {
  readonly code: Locale
  /** Name in English, used in the language switcher for non-Arabic readers. */
  readonly label: string
  /** Endonym — what the language calls itself. */
  readonly nativeLabel: string
  readonly dir: Direction
  readonly htmlLang: string
}

export const localeMeta: Record<Locale, LocaleMeta> = {
  en: { code: 'en', label: 'English', nativeLabel: 'English', dir: 'ltr', htmlLang: 'en' },
  ar: { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', dir: 'rtl', htmlLang: 'ar' },
}

/** Cookie that remembers the visitor's explicit language choice. */
export const LOCALE_COOKIE = 'nexora.locale'

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

export function getDirection(locale: Locale): Direction {
  return localeDirections[locale]
}

/** Builds a locale-prefixed path: `localePath('ar', '/projects') → '/ar/projects'`. */
export function localePath(locale: Locale, path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return normalized === '/' ? `/${locale}` : `/${locale}${normalized}`
}
