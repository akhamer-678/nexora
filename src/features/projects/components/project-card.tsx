'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { localePath } from '@/core/i18n/config'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import { CATEGORY_LABELS } from '@/features/projects/config/categories'
import type { Project } from '@/features/projects/types'
import { cn } from '@/lib/utils/cn'

export function ProjectCard({
  project,
  priority = false,
  className,
}: {
  readonly project: Project
  readonly priority?: boolean
  readonly className?: string
}) {
  const { locale } = useLocale()
  const dictionary = useDictionary()

  return (
    <Link
      href={localePath(locale, `/projects/${project.slug}`)}
      className={cn('group block', className)}
    >
      <div className="relative aspect-[10/13] overflow-hidden rounded-lg border border-hairline bg-obsidian">
        <Image
          src={project.cover.src}
          alt={project.cover.alt[locale]}
          fill
          unoptimized
          priority={priority}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
          className="object-cover transition-transform duration-700 ease-architectural group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent" />

        <span className="absolute start-4 top-4 rounded-pill border border-gold/30 bg-obsidian/60 px-3 py-1 text-[0.55rem] font-semibold tracking-luxe text-gold uppercase backdrop-blur-sm">
          {CATEGORY_LABELS[project.category][locale]}
        </span>
        <span className="absolute end-4 top-4 flex h-9 w-9 items-center justify-center rounded-pill border border-alabaster/20 bg-obsidian/60 text-alabaster/80 backdrop-blur-sm transition-colors duration-300 group-hover:border-gold/50 group-hover:text-gold">
          <ArrowUpRight className="directional-icon h-4 w-4" aria-hidden="true" />
        </span>

        <div className="absolute inset-x-4 bottom-4">
          <p className="text-[0.6rem] tracking-luxe text-gold uppercase">
            {dictionary.actions.viewProject}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg leading-snug">{project.title[locale]}</h3>
          <p className="mt-1 text-xs tracking-wide text-muted">
            {project.location.city[locale]}, {project.location.country[locale]}
          </p>
        </div>
        <span className="shrink-0 font-display text-sm text-muted">{project.year}</span>
      </div>
    </Link>
  )
}
