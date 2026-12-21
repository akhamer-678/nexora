'use client'

import { localePath } from '@/core/i18n/config'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import { Reveal } from '@/shared/animation/reveal'
import { ButtonLink } from '@/shared/ui/button'
import { Container } from '@/shared/ui/container'

/** Closing call-to-action band. Grid + a gold under-glow, no media to load. */
export function CtaSection() {
  const { locale } = useLocale()
  const dictionary = useDictionary()

  return (
    <section className="relative isolate overflow-hidden border-t border-hairline">
      <div className="architectural-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_120%,rgba(212,175,55,0.18),transparent_60%)]"
        aria-hidden="true"
      />

      <Container className="py-20 text-center lg:py-28">
        <Reveal>
          <p className="text-[0.65rem] font-semibold tracking-luxe text-gold uppercase">
            {dictionary.home.cta.eyebrow}
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-[clamp(2rem,6vw,3.5rem)] leading-tight">
            {dictionary.home.cta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted">
            {dictionary.home.cta.subtitle}
          </p>
          <div className="mt-9 flex justify-center">
            <ButtonLink href={localePath(locale, '/consultation')} size="lg">
              {dictionary.actions.startProject}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
