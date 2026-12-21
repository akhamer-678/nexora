'use client'

import { Quote } from 'lucide-react'

import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import type { Testimonial } from '@/features/home/types'
import { Container } from '@/shared/ui/container'
import { Section } from '@/shared/ui/section'
import { SectionHeading } from '@/shared/ui/section-heading'

/**
 * Executive testimonials. A swipeable snap rail on phones, settling into a
 * three-up grid on desktop. Each card keeps its attribution flush to the base.
 */
export function TestimonialsSection({
  testimonials,
}: {
  readonly testimonials: readonly Testimonial[]
}) {
  const { locale } = useLocale()
  const dictionary = useDictionary()

  return (
    <Section className="border-t border-hairline bg-obsidian-soft">
      <Container>
        <SectionHeading
          eyebrow={dictionary.home.testimonials.eyebrow}
          title={dictionary.home.testimonials.title}
        />

        <ul className="snap-rail no-scrollbar -mx-5 mt-10 flex gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 lg:mt-14 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible">
          {testimonials.map((testimonial) => (
            <li
              key={testimonial.id}
              className="snap-item w-[82vw] max-w-md shrink-0 sm:w-[58vw] lg:w-auto lg:max-w-none"
            >
              <figure className="flex h-full flex-col rounded-lg border border-hairline bg-surface/40 p-6">
                <Quote className="h-6 w-6 text-gold/70" aria-hidden="true" />
                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-alabaster/85">
                  {testimonial.quote[locale]}
                </blockquote>
                <figcaption className="mt-6 border-t border-hairline pt-5">
                  <p className="text-sm text-alabaster">{testimonial.author}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {testimonial.role[locale]} · {testimonial.company}
                  </p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
