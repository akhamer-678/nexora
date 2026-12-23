import type { LocalizedText, SocialLink } from '@/core/types'

/**
 * NEXORA — Brand & business constants.
 * The single source of truth for identity, contact details and SEO defaults.
 */
export const siteConfig = {
  name: 'NEXORA',
  legalName: 'NEXORA Design & Build',
  tagline: {
    en: 'OUR VISION. OUR SIGNATURE.',
    ar: 'رؤيتنا. بصمتنا.',
  } satisfies LocalizedText,
  description: {
    en: 'NEXORA is a luxury interior design, architecture and turnkey fit-out studio shaping commercial, hospitality and residential environments across Egypt.',
    ar: 'نيكسورا استوديو متخصص في التصميم الداخلي والعمارة والتنفيذ بنظام تسليم المفتاح للمساحات التجارية والفندقية والسكنية الفاخرة في مصر.',
  } satisfies LocalizedText,
  /**
   * Canonical, locale-less origin. Locale prefixes are appended at build time.
   * Overridable per environment via NEXT_PUBLIC_SITE_URL (e.g. the free
   * `<project>.vercel.app` URL), falling back to the production domain.
   * Must include the protocol, e.g. `https://nexora.vercel.app`.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.nexora.studio',
  ogImage: '/og/nexora-cover.jpg',
  foundedYear: 2009,
  /** Founder & principal of the firm. */
  founder: {
    en: 'Eng. Mohamed Samir',
    ar: 'م. محمد سمير',
  } satisfies LocalizedText,
  contact: {
    email: 'studio@nexora.studio',
    phone: '+20 10 9518 0928',
    /** Digits only — used to build wa.me deep links. */
    whatsapp: '201095180928',
    address: {
      en: 'District 1, Fifth Settlement, New Cairo, Egypt',
      ar: 'الحي الأول، التجمع الخامس، القاهرة الجديدة، مصر',
    } satisfies LocalizedText,
    hours: {
      en: 'Sun – Thu, 09:00 – 18:00',
      ar: 'الأحد – الخميس، ٠٩:٠٠ – ١٨:٠٠',
    } satisfies LocalizedText,
  },
  /** X (Twitter) handle, with leading @ — used for twitter:site / twitter:creator. */
  twitterHandle: '@nexora',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/nexora', icon: 'instagram' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/nexora', icon: 'linkedin' },
    { label: 'Facebook', href: 'https://facebook.com/nexora', icon: 'facebook' },
    { label: 'Twitter', href: 'https://x.com/nexora', icon: 'twitter' },
  ] satisfies readonly SocialLink[],
} as const

export type SiteConfig = typeof siteConfig
