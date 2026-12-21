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
    en: 'NEXORA is a luxury interior design, architecture and turnkey fit-out studio shaping commercial, hospitality and residential environments.',
    ar: 'نيكسورا استوديو متخصص في التصميم الداخلي والعمارة والتنفيذ بنظام تسليم المفتاح للمساحات التجارية والفندقية والسكنية الفاخرة.',
  } satisfies LocalizedText,
  /** Canonical, locale-less origin. Locale prefixes are appended at build time. */
  url: 'https://www.nexora.studio',
  ogImage: '/og/nexora-cover.jpg',
  foundedYear: 2009,
  contact: {
    email: 'studio@nexora.studio',
    phone: '+971 4 000 0000',
    /** Digits only — used to build wa.me deep links. */
    whatsapp: '971500000000',
    address: {
      en: 'Studio 12, Design District, Dubai, UAE',
      ar: 'استوديو ١٢، حي التصميم، دبي، الإمارات',
    } satisfies LocalizedText,
    hours: {
      en: 'Sun – Thu, 09:00 – 18:00',
      ar: 'الأحد – الخميس، ٠٩:٠٠ – ١٨:٠٠',
    } satisfies LocalizedText,
  },
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/nexora', icon: 'instagram' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/nexora', icon: 'linkedin' },
    { label: 'Behance', href: 'https://behance.net/nexora', icon: 'behance' },
    { label: 'Pinterest', href: 'https://pinterest.com/nexora', icon: 'pinterest' },
  ] satisfies readonly SocialLink[],
} as const

export type SiteConfig = typeof siteConfig
