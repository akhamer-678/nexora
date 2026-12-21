import { NextResponse, type NextRequest } from 'next/server'
import type { Locale } from '@/core/types'
import { LOCALE_COOKIE, defaultLocale, isLocale, locales } from '@/core/i18n/config'

/**
 * NEXORA — Locale negotiation (Next 16 `proxy` convention).
 * -----------------------------------------------------------------------------
 * Any request without a locale prefix (`/projects`) is redirected to a
 * locale-prefixed URL (`/ar/projects`). Preference order:
 *   1. The visitor's explicit choice (cookie)
 *   2. `Accept-Language` (browser preferences)
 *   3. The default locale
 */

function detectLocale(request: NextRequest): Locale {
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value
  if (cookie && isLocale(cookie)) return cookie

  const acceptLanguage = request.headers.get('accept-language') ?? ''
  const preferred = acceptLanguage
    .split(',')
    .map((part) => part.split(';')[0]?.trim().toLowerCase())
    .filter((value): value is string => Boolean(value))

  for (const tag of preferred) {
    const base = tag.split('-')[0]
    if (base && isLocale(base)) return base
  }

  return defaultLocale
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  )
  if (hasLocale) {
    return NextResponse.next()
  }

  const locale = detectLocale(request)
  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`
  return NextResponse.redirect(url)
}

export const config = {
  // Run on every path except Next internals, API routes and static files.
  matcher: ['/((?!_next|api|.*\\..*).*)'],
}
