'use client'

import { motion } from 'framer-motion'

import { fadeInUp, staggerContainer, viewportOnce } from '@/core/design/motion'
import { ServiceCard } from '@/features/services/components/service-card'
import type { Service } from '@/features/services/types'

/**
 * The full discipline catalogue as a responsive grid — a swipe-free, exhaustive
 * view reserved for the dedicated services route. Cards stagger in as one unit.
 */
export function ServiceGrid({ services }: { readonly services: readonly Service[] }) {
  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      {services.map((service) => (
        <motion.li key={service.id} variants={fadeInUp} className="h-full">
          <ServiceCard service={service} />
        </motion.li>
      ))}
    </motion.ul>
  )
}
