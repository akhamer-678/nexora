'use client'

import { Languages } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'

import { LOCALE_COOKIE, localeMeta, localePath, locales } from '@/core/i18n/config'
import { useLocale } from '@/core/i18n/locale-provider'
import type { Locale } from '@/core/types'
import { cn } from '@/lib/utils/cn'

const SHORT_CODE: Record<Locale, string> = { en: 'EN', ar: 'AR' }

/** Persists the explicit language choice so the proxy honours it on the next request. */
function persistLocaleCookie(locale: Locale): void {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`
}

/**
 * RTL/LTR switcher.
 * Preserves the current route (only the leading locale segment changes), persists
 * the explicit choice in a cookie so the proxy honours it on the next request,
 * and lets CSS logical properties reflow the whole page — no reload flicker.
 */
export function LanguageSwitcher({ className }: { readonly className?: string }) {
  const { locale, dictionary } = useLocale()
  const pathname = usePathname()
  const router = useRouter()

  const switchTo = (next: Locale) => {
    if (next === locale) return

    persistLocaleCookie(next)

    const [, ...rest] = pathname.split('/').filter(Boolean)
    router.replace(rest.length > 0 ? `/${next}/${rest.join('/')}` : localePath(next, '/'))
  }

  return (
    <div
      role="group"
      aria-label={dictionary.actions.switchLanguage}
      className={cn(
        'inline-flex items-center gap-0.5 rounded-pill border border-gold/20 p-0.5',
        className,
      )}
    >
      <Languages className="ms-2 me-1 h-3.5 w-3.5 text-gold/70" aria-hidden="true" />
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => switchTo(code)}
          aria-pressed={code === locale}
          title={localeMeta[code].nativeLabel}
          className={cn(
            'tap-target rounded-pill px-2.5 text-[0.68rem] font-semibold tracking-wide transition-colors',
            code === locale ? 'bg-gold text-obsidian' : 'text-muted hover:text-alabaster',
          )}
        >
          {SHORT_CODE[code]}
        </button>
      ))}
    </div>
  )
}
