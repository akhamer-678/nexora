'use client'

import { ArrowUpRight } from 'lucide-react'

import { localePath } from '@/core/i18n/config'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import { ServiceCard } from '@/features/services/components/service-card'
import type { Service } from '@/features/services/types'
import { Reveal } from '@/shared/animation/reveal'
import { ButtonLink } from '@/shared/ui/button'
import { Container } from '@/shared/ui/container'
import { Section } from '@/shared/ui/section'
import { SectionHeading } from '@/shared/ui/section-heading'

/**
 * The services matrix. A native-feeling horizontal swipe rail on phones that
 * becomes a tidy grid from `lg`. The whole rail reveals as one unit so cards
 * scrolled off-screen are never left in a hidden animation state.
 */
export function ServicesSection({ services }: { readonly services: readonly Service[] }) {
  const { locale } = useLocale()
  const dictionary = useDictionary()

  return (
    <Section id="services" className="border-t border-hairline">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={dictionary.home.services.eyebrow}
            title={dictionary.home.services.title}
            subtitle={dictionary.home.services.subtitle}
          />
          <ButtonLink
            href={localePath(locale, '/services')}
            variant="ghost"
            className="hidden shrink-0 lg:inline-flex"
          >
            {dictionary.actions.exploreServices}
            <ArrowUpRight className="directional-icon h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <Reveal className="mt-10 lg:mt-14">
          <ul className="snap-rail no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible xl:grid-cols-4">
            {services.map((service) => (
              <li
                key={service.id}
                className="snap-item w-[78vw] max-w-xs shrink-0 sm:w-[46vw] lg:w-auto lg:max-w-none"
              >
                <ServiceCard service={service} />
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-8 lg:hidden">
          <ButtonLink href={localePath(locale, '/services')} variant="secondary">
            {dictionary.actions.exploreServices}
            <ArrowUpRight className="directional-icon h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  )
}
