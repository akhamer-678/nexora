'use client'

import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'

import { fadeInUp, staggerContainerSlow, viewportOnce } from '@/core/design/motion'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import type { ProcessStep } from '@/features/services/types'

/**
 * The six-stage turnkey workflow as an ordered, mobile-first timeline.
 * The rail is a single absolutely-positioned hairline (logical `start`, so it
 * mirrors cleanly in RTL); each numbered marker masks it as the list scrolls in.
 */
export function ProcessTimeline({ steps }: { readonly steps: readonly ProcessStep[] }) {
  const { locale } = useLocale()
  const copy = useDictionary().services.process

  return (
    <div className="relative">
      <span aria-hidden="true" className="absolute inset-y-0 start-3 w-px bg-hairline" />

      <motion.ol
        variants={staggerContainerSlow}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="space-y-0"
      >
        {steps.map((step) => (
          <motion.li
            key={step.id}
            variants={fadeInUp}
            className="relative flex gap-5 pb-12 last:pb-0"
          >
            <span className="relative z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-pill border border-gold/40 bg-obsidian font-display text-[0.6rem] text-gold">
              {step.index}
            </span>

            <div className="flex-1 pb-1">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <p className="text-[0.6rem] font-semibold tracking-luxe text-muted uppercase">
                  {copy.stepLabel} {String(step.index).padStart(2, '0')}
                </p>
                <span className="inline-flex items-center gap-1.5 text-[0.6rem] text-gold/80">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {step.durationLabel[locale]}
                </span>
              </div>

              <h3 className="mt-2 text-xl leading-snug lg:text-2xl">{step.title[locale]}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                {step.description[locale]}
              </p>

              <div className="mt-4">
                <p className="text-[0.6rem] tracking-luxe text-muted/70 uppercase">
                  {copy.deliverablesLabel}
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {step.deliverables.map((deliverable) => (
                    <li
                      key={deliverable.en}
                      className="rounded-pill border border-hairline px-3 py-1 text-[0.65rem] text-muted"
                    >
                      {deliverable[locale]}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </div>
  )
}
