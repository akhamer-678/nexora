import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react'

import { siteConfig } from '@/core/config/site'
import { getDictionary } from '@/core/i18n'
import { defaultLocale, isLocale, localePath } from '@/core/i18n/config'
import { architecturalFirm } from '@/lib/seo/structured-data'
import { Reveal } from '@/shared/animation/reveal'
import { ButtonLink } from '@/shared/ui/button'
import { Container } from '@/shared/ui/container'
import { JsonLd } from '@/shared/ui/json-ld'
import { Section } from '@/shared/ui/section'
import { SectionHeading } from '@/shared/ui/section-heading'

/**
 * About — the studio.
 * A server component: the narrative is static copy, so the page ships as HTML
 * with only the reveal wrappers hydrating. The firm entity is emitted as JSON-LD.
 */
export async function generateMetadata({ params }: PageProps<'/[locale]/about'>): Promise<Metadata> {
  const { locale } = await params
  const activeLocale = isLocale(locale) ? locale : defaultLocale
  const dictionary = getDictionary(activeLocale)

  return {
    title: dictionary.about.meta.title,
    description: dictionary.about.meta.description,
    alternates: {
      canonical: `/${activeLocale}/about`,
      languages: {
        en: '/en/about',
        ar: '/ar/about',
        'x-default': '/en/about',
      },
    },
    openGraph: {
      title: `${dictionary.about.meta.title} · NEXORA`,
      description: dictionary.about.meta.description,
      url: `/${activeLocale}/about`,
    },
  }
}

const PORTRAIT = {
  src: '/art/studio-vision-cover.svg',
  alt: {
    en: 'The NEXORA studio at work',
    ar: 'استوديو نيكسورا أثناء العمل',
  },
} as const

export default async function AboutPage({ params }: PageProps<'/[locale]/about'>) {
  const { locale } = await params
  const activeLocale = isLocale(locale) ? locale : defaultLocale
  const dictionary = getDictionary(activeLocale)
  const about = dictionary.about

  return (
    <>
      <JsonLd data={architecturalFirm(activeLocale)} />

      <main className="flex flex-1 flex-col">
        <Section>
          <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow={about.eyebrow} title={about.title} subtitle={about.lead} />
              <Reveal className="mt-8 flex items-center gap-3 text-sm">
                <span className="h-px w-8 shrink-0 bg-gold/60" aria-hidden="true" />
                <span>
                  <span className="text-alabaster">{siteConfig.founder[activeLocale]}</span>
                  <span className="text-muted"> · {about.founderLabel}</span>
                </span>
              </Reveal>
            </div>
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-hairline bg-obsidian">
                <Image
                  src={PORTRAIT.src}
                  alt={PORTRAIT.alt[activeLocale]}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </Container>
        </Section>

        <Section className="border-t border-hairline">
          <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="text-2xl leading-tight lg:text-3xl">{about.storyHeading}</h2>
            </div>
            <div className="lg:col-span-8">
              <div className="space-y-5">
                {about.story.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed text-muted sm:text-base">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        <Section className="border-t border-hairline">
          <Container>
            <SectionHeading eyebrow={about.values.eyebrow} title={about.values.title} />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {about.values.items.map((item, index) => (
                <Reveal key={item.title} className="h-full">
                  <article className="flex h-full flex-col rounded-lg border border-hairline bg-surface/40 p-6">
                    <span className="font-display text-sm text-gold">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-4 text-lg leading-snug">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>

        <Section className="border-t border-hairline">
          <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="text-2xl leading-tight lg:text-3xl">{about.factsHeading}</h2>
              <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="bg-obsidian p-5">
                    <dt className="text-[0.6rem] tracking-luxe text-muted uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-2 font-display text-lg text-alabaster">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-2xl leading-tight lg:text-3xl">{about.visitHeading}</h2>
              <ul className="mt-6 space-y-4 text-sm text-muted">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" aria-hidden="true" />
                  <span>{siteConfig.contact.address[activeLocale]}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" aria-hidden="true" />
                  <span>{siteConfig.contact.hours[activeLocale]}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" aria-hidden="true" />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="transition-colors hover:text-alabaster"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" aria-hidden="true" />
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                    className="transition-colors hover:text-alabaster"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </li>
              </ul>

              <div className="mt-8">
                <ButtonLink href={localePath(activeLocale, '/consultation')}>
                  {dictionary.actions.bookConsultation}
                  <ArrowRight className="directional-icon h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </Container>
        </Section>
      </main>
    </>
  )
}
