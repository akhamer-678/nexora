'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

import { fadeInUp, scaleReveal, staggerContainer, viewportOnce } from '@/core/design/motion'
import { siteConfig } from '@/core/config/site'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import type { HomeStat } from '@/features/home/types'
import { Reveal } from '@/shared/animation/reveal'
import { SectionHeading } from '@/shared/ui/section-heading'
import { Section } from '@/shared/ui/section'
import { Container } from '@/shared/ui/container'

/**
 * Brand philosophy: an editorial statement paired with the studio's headline
 * facts. Copy resolves first, then the facts tick in one by one.
 */
export function PhilosophySection({ stats }: { readonly stats: readonly HomeStat[] }) {
  const { locale } = useLocale()
  const dictionary = useDictionary()

  return (
    <Section id="philosophy" className="border-t border-hairline">
      <Container>
        <div className="grid items-center gap-y-14 lg:grid-cols-2 lg:gap-x-16">
          <div>
            <SectionHeading
              eyebrow={dictionary.home.philosophy.eyebrow}
              title={dictionary.home.philosophy.title}
            />

            <Reveal className="mt-6">
              <p className="max-w-xl text-base leading-relaxed text-muted">
                {dictionary.home.philosophy.body}
              </p>
            </Reveal>

            <motion.dl
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
            >
              {stats.map((stat) => (
                <motion.div key={stat.id} variants={fadeInUp}>
                  <dt className="font-display text-3xl text-gold">{stat.value}</dt>
                  <dd className="mt-1 text-xs leading-snug tracking-wide text-muted">
                    {stat.label[locale]}
                  </dd>
                </motion.div>
              ))}
            </motion.dl>
          </div>

          <Reveal variants={scaleReveal} className="relative">
            <div className="relative aspect-[10/13] overflow-hidden rounded-lg border border-hairline bg-obsidian lg:aspect-[4/5]">
              <Image
                src="/art/studio-vision-cover.svg"
                alt={dictionary.home.philosophy.title}
                fill
                unoptimized
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-lg border border-gold/20 bg-obsidian/80 px-5 py-4 backdrop-blur-md">
                <p className="text-[0.6rem] tracking-luxe text-gold uppercase">
                  {siteConfig.name}
                </p>
                <p className="mt-1 text-sm text-alabaster/80">{dictionary.footer.tagline}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
