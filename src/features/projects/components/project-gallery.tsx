'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'

import { DURATION, EASE } from '@/core/design/motion'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import { cn } from '@/lib/utils/cn'

import { PROJECT_CATEGORY_OPTIONS } from '../config/categories'
import type { Project, ProjectCategoryFilter } from '../types'
import { ProjectCard } from './project-card'

/**
 * Filterable portfolio gallery.
 * The chip rail scrolls horizontally with snap on phones and wraps on larger
 * screens. Filtering is client-side over the already-resolved list, so switching
 * categories is instant and the grid re-flows with a weighted, non-bouncy motion.
 */
export function ProjectGallery({ projects }: { readonly projects: readonly Project[] }) {
  const { locale } = useLocale()
  const dictionary = useDictionary()
  const [active, setActive] = useState<ProjectCategoryFilter>('all')

  const visible = useMemo(
    () =>
      active === 'all' ? projects : projects.filter((project) => project.category === active),
    [projects, active],
  )

  return (
    <div>
      <div
        role="group"
        aria-label={dictionary.nav.projects}
        className="snap-rail no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {PROJECT_CATEGORY_OPTIONS.map((option) => {
          const isActive = option.value === active
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(option.value)}
              className={cn(
                'tap-target snap-item inline-flex items-center whitespace-nowrap rounded-pill border px-4 text-xs tracking-wide transition-colors duration-300 ease-architectural',
                isActive
                  ? 'border-gold/60 bg-gold/10 text-gold'
                  : 'border-hairline bg-surface/40 text-muted hover:border-gold/30 hover:text-alabaster',
              )}
            >
              {option.label[locale]}
            </button>
          )
        })}
      </div>

      {visible.length > 0 ? (
        <motion.ul layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: DURATION.fast, ease: EASE.ARCHITECTURAL }}
              >
                <ProjectCard project={project} priority={index < 3} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <p className="mt-12 text-center text-sm text-muted">{dictionary.portfolio.emptyState}</p>
      )}
    </div>
  )
}
