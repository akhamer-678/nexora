import { siteConfig } from '@/core/config/site'
import { localePath } from '@/core/i18n/config'
import type { Locale } from '@/core/types'
import type { Service } from '@/features/services/types'

/**
 * NEXORA — Structured data (schema.org / JSON-LD)
 * -----------------------------------------------------------------------------
 * Pure, framework-agnostic builders. Each returns a plain object that is
 * serialized verbatim by `<JsonLd>` in the server-rendered head. Keeping the
 * shapes here (not inline in routes) means the firm entity and its services are
 * described once and referenced everywhere by `@id`.
 */

export interface JsonLdNode {
  readonly '@context': 'https://schema.org'
  readonly '@type': string | readonly string[]
  readonly [key: string]: unknown
}

/** Absolute, locale-prefixed URL for a route. */
function absolute(locale: Locale, path = '/'): string {
  return `${siteConfig.url}${localePath(locale, path)}`
}

/** Stable identifier for the studio entity, referenced by every service node. */
const ORGANIZATION_ID = `${siteConfig.url}/#organization`

/**
 * The studio itself. Emitted as an `Organization` + `ProfessionalService` so it
 * is eligible for both knowledge-panel and local-business rich results. This is
 * the NEXORA "architectural firm" entity.
 */
export function architecturalFirm(locale: Locale): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORGANIZATION_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: siteConfig.legalName,
    url: absolute(locale),
    description: siteConfig.description[locale],
    slogan: siteConfig.tagline[locale],
    foundingDate: String(siteConfig.foundedYear),
    founder: {
      '@type': 'Person',
      name: siteConfig.founder[locale],
      jobTitle: locale === 'ar' ? 'المؤسس' : 'Founder',
    },
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    logo: `${siteConfig.url}${siteConfig.ogImage}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.contact.address[locale],
      addressLocality: locale === 'ar' ? 'القاهرة الجديدة' : 'New Cairo',
      addressCountry: 'EG',
    },
    areaServed: [{ '@type': 'Country', name: 'Egypt' }],
    knowsAbout: [
      'Interior design',
      'Architecture',
      'Turnkey fit-out',
      'Hospitality design',
      'Custom furniture',
    ],
    sameAs: siteConfig.socials.map((social) => social.href),
  }
}

/**
 * The site itself, linking the firm entity to the domain. Emitted on the home
 * page so search engines map the site → publisher → organisation cleanly.
 */
export function webSite(locale: Locale): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: absolute(locale),
    inLanguage: locale,
    publisher: { '@id': ORGANIZATION_ID },
  }
}

/**
 * A single discipline from the services catalogue, referencing the firm by
 * `@id` and enumerating its capabilities as an offer catalogue.
 */
export function serviceNode(locale: Locale, service: Service): JsonLdNode {
  const name = service.title[locale]

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absolute(locale, '/services')}#${service.id}`,
    name,
    serviceType: name,
    description: service.description[locale],
    url: absolute(locale, '/services'),
    provider: { '@id': ORGANIZATION_ID },
    areaServed: [{ '@type': 'Country', name: 'Egypt' }],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name,
      itemListElement: service.capabilities.map((capability, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: { '@type': 'Service', name: capability[locale] },
      })),
    },
  }
}

/** The full services catalogue as an `ItemList` of `Service` entries. */
export function servicesCatalog(locale: Locale, services: readonly Service[]): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${siteConfig.name} — Services`,
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: serviceNode(locale, service),
    })),
  }
}
