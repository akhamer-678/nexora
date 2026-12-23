import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import {
  Amiri,
  Cairo,
  Cinzel,
  Cormorant_Garamond,
  IBM_Plex_Sans_Arabic,
  Plus_Jakarta_Sans,
} from 'next/font/google'

import { siteConfig } from '@/core/config/site'
import { getDictionary } from '@/core/i18n'
import { isLocale, localeDirections, locales, defaultLocale } from '@/core/i18n/config'
import { LocaleProvider } from '@/core/i18n/locale-provider'
import { MotionProvider } from '@/shared/animation/motion-provider'
import { AppShell } from '@/shared/layout/app-shell'

import '../globals.css'

/**
 * NEXORA — Root layout (per locale).
 * -----------------------------------------------------------------------------
 * This is the application's root layout: it owns `<html>`, both display/body font
 * families, and the locale context. Nesting it under `[locale]` gives every route
 * a crawlable, language-specific URL that is statically generated at build time.
 *
 * next/font self-hosts every family — no runtime request to Google, no layout shift.
 */

const cinzel = Cinzel({ subsets: ['latin'], variable: '--font-cinzel', display: 'swap' })
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
})
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' })
const amiri = Amiri({ subsets: ['arabic'], weight: ['400', '700'], variable: '--font-amiri', display: 'swap' })
const cairo = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-cairo', display: 'swap' })
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex-arabic',
  display: 'swap',
})

const fontVariables = [
  cinzel.variable,
  cormorant.variable,
  jakarta.variable,
  amiri.variable,
  cairo.variable,
  plexArabic.variable,
].join(' ')

export const viewport: Viewport = {
  themeColor: '#0D0D0D',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params
  const activeLocale = isLocale(locale) ? locale : defaultLocale
  const dictionary = getDictionary(activeLocale)
  const title = `${siteConfig.name} — ${siteConfig.tagline[activeLocale]}`

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: title,
      template: `%s · ${siteConfig.name}`,
    },
    description: dictionary.meta.description,
    keywords: [...dictionary.meta.keywords],
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
    creator: siteConfig.legalName,
    alternates: {
      canonical: `/${activeLocale}`,
      languages: {
        en: '/en',
        ar: '/ar',
        'x-default': '/en',
      },
    },
    openGraph: {
      type: 'website',
      siteName: siteConfig.name,
      title,
      description: dictionary.meta.description,
      url: `/${activeLocale}`,
      locale: activeLocale === 'ar' ? 'ar_EG' : 'en_US',
      alternateLocale: activeLocale === 'ar' ? ['en_US'] : ['ar_EG'],
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: {
      card: 'summary_large_image',
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      title,
      description: dictionary.meta.description,
      images: [siteConfig.ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function LocaleRootLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const direction = localeDirections[locale]
  const dictionary = getDictionary(locale)

  return (
    <html
      lang={locale}
      dir={direction}
      data-scroll-behavior="smooth"
      className={fontVariables}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col bg-obsidian text-alabaster">
        <LocaleProvider locale={locale} direction={direction} dictionary={dictionary}>
          <MotionProvider>
            <AppShell locale={locale}>{children}</AppShell>
          </MotionProvider>
        </LocaleProvider>
      </body>
    </html>
  )
}
