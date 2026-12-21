'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'

import { fadeInUp, staggerContainer } from '@/core/design/motion'
import { localePath } from '@/core/i18n/config'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import { ButtonLink } from '@/shared/ui/button'
import { Container } from '@/shared/ui/container'
import { Monogram } from '@/shared/ui/monogram'

/**
 * Full-viewport hero. The composition is type + the brand grid + a single gold
 * glow — no heavy media, so it paints instantly and holds 60fps on low-power
 * phones. Elements resolve top-to-bottom like a masthead being laid out.
 */
export function HeroSection() {
  const { locale } = useLocale()
  const dictionary = useDictionary()

  return (
    <section className="relative isolate flex min-h-[calc(100svh-var(--header-h))] items-center overflow-hidden">
      <div className="architectural-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="animate-nexora-pulse pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_18%,rgba(212,175,55,0.16),transparent_55%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-obsidian to-transparent"
        aria-hidden="true"
      />
      <Monogram
        className="pointer-events-none absolute end-[3%] top-1/2 -z-10 hidden h-[520px] w-[520px] -translate-y-1/2 text-gold/[0.05] lg:block"
        title={null}
        framed={false}
      />

      <Container className="py-20">
        <motion.div
          className="max-w-3xl"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={fadeInUp}
            className="flex items-center gap-3 text-[0.65rem] font-semibold tracking-luxe text-gold uppercase"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {dictionary.home.hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            className="mt-6 text-[clamp(2.6rem,9vw,5.5rem)] leading-[0.98]"
          >
            {dictionary.home.hero.title}
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-gold-gradient mt-4 font-display text-lg tracking-luxe"
          >
            {dictionary.footer.tagline}
          </motion.p>

          <motion.p
            variants={fadeInUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted"
          >
            {dictionary.home.hero.subtitle}
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href={localePath(locale, '/consultation')} size="lg">
              {dictionary.actions.bookConsultation}
            </ButtonLink>
            <ButtonLink href={localePath(locale, '/services')} variant="secondary" size="lg">
              {dictionary.actions.exploreServices}
            </ButtonLink>
          </motion.div>
        </motion.div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute inset-x-0 bottom-6 flex flex-col items-center gap-2 text-[0.6rem] tracking-luxe text-muted uppercase"
      >
        <span>{dictionary.common.scrollToExplore}</span>
        <ArrowDown className="h-4 w-4 animate-bounce text-gold" aria-hidden="true" />
      </motion.div>
    </section>
  )
}
