'use client'

import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer, viewportOnce } from '@/core/design/motion'
import { cn } from '@/lib/utils/cn'

interface SectionHeadingProps {
  readonly eyebrow: string
  readonly title: string
  readonly subtitle?: string
  readonly align?: 'start' | 'center'
  readonly className?: string
}

/**
 * The recurring section header: a gold eyebrow marker, the display title and an
 * optional lead paragraph. Staggered in so the type resolves like a masthead
 * being laid out, never a single generic fade.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'start',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <motion.header
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn('flex flex-col gap-4', centered && 'items-center text-center', className)}
    >
      <motion.p
        variants={fadeInUp}
        className="flex items-center gap-3 text-[0.65rem] font-semibold tracking-luxe text-gold uppercase"
      >
        {!centered && <span className="h-px w-8 bg-gold/50" aria-hidden="true" />}
        {eyebrow}
        {centered && <span className="h-px w-8 bg-gold/50" aria-hidden="true" />}
      </motion.p>

      <motion.h2
        variants={fadeInUp}
        className="text-3xl leading-tight xs:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeInUp}
          className={cn('text-sm leading-relaxed text-muted', centered ? 'max-w-2xl' : 'max-w-xl')}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.header>
  )
}
