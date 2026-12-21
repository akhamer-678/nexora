'use client'

import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'

import { scaleReveal } from '@/core/design/motion'
import { localePath } from '@/core/i18n/config'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import { BeforeAfterSlider } from '@/features/projects/components/before-after-slider'
import { ProjectCard } from '@/features/projects/components/project-card'
import type { Project } from '@/features/projects/types'
import { Reveal } from '@/shared/animation/reveal'
import { ButtonLink } from '@/shared/ui/button'
import { Container } from '@/shared/ui/container'
import { Section } from '@/shared/ui/section'
import { SectionHeading } from '@/shared/ui/section-heading'

/**
 * Selected work. The lead project is presented with the touch Before/After
 * comparison (our 3D vision vs. the delivered reality); the remaining featured
 * projects stack beside it. Everything reflows to a single column on phones.
 */
export function FeaturedProjectsSection({
  projects,
}: {
  readonly projects: readonly Project[]
}) {
  const { locale } = useLocale()
  const dictionary = useDictionary()
  const [lead, ...rest] = projects

  if (!lead) return null

  return (
    <Section id="projects" className="border-t border-hairline bg-obsidian-soft">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={dictionary.home.projects.eyebrow}
            title={dictionary.home.projects.title}
            subtitle={dictionary.home.projects.subtitle}
          />
          <ButtonLink
            href={localePath(locale, '/projects')}
            variant="ghost"
            className="hidden shrink-0 lg:inline-flex"
          >
            {dictionary.actions.viewAllProjects}
            <ArrowUpRight className="directional-icon h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal variants={scaleReveal}>
              {lead.beforeAfter ? (
                <BeforeAfterSlider
                  pair={lead.beforeAfter}
                  beforeLabel={dictionary.common.before}
                  afterLabel={dictionary.common.after}
                />
              ) : (
                <div className="relative aspect-[7/5] overflow-hidden rounded-lg border border-hairline bg-obsidian">
                  <BeforeAfterFallback project={lead} />
                </div>
              )}
            </Reveal>

            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-2xl leading-snug">{lead.title[locale]}</h3>
                <p className="mt-1 text-xs tracking-wide text-muted">
                  {lead.location.city[locale]}, {lead.location.country[locale]} · {lead.year}
                </p>
              </div>
              <ButtonLink
                href={localePath(locale, `/projects/${lead.slug}`)}
                variant="ghost"
                className="shrink-0"
              >
                {dictionary.actions.viewProject}
                <ArrowUpRight className="directional-icon h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:gap-6">
            {rest.map((project) => (
              <Reveal key={project.id}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10 lg:hidden">
          <ButtonLink href={localePath(locale, '/projects')} variant="secondary">
            {dictionary.actions.viewAllProjects}
            <ArrowUpRight className="directional-icon h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  )
}

/** Lead project cover, used only when a project has no Before/After pair. */
function BeforeAfterFallback({ project }: { readonly project: Project }) {
  const { locale } = useLocale()
  return (
    <Image
      src={project.cover.src}
      alt={project.cover.alt[locale]}
      fill
      unoptimized
      sizes="(max-width: 1024px) 100vw, 58vw"
      className="object-cover"
    />
  )
}
