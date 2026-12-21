'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { scaleReveal } from '@/core/design/motion'
import { localePath } from '@/core/i18n/config'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import { Reveal } from '@/shared/animation/reveal'
import { ButtonLink } from '@/shared/ui/button'
import { Container } from '@/shared/ui/container'
import { Section } from '@/shared/ui/section'
import { cn } from '@/lib/utils/cn'

import { CATEGORY_LABELS } from '../config/categories'
import type { Project, ProjectDiscipline } from '../types'
import { BeforeAfterSlider } from './before-after-slider'
import { ProjectCard } from './project-card'

/** Labels for the design disciplines a project covers. */
const DISCIPLINE_LABELS: Record<ProjectDiscipline, { en: string; ar: string }> = {
  interior: { en: 'Interior Design', ar: 'تصميم داخلي' },
  architecture: { en: 'Architecture', ar: 'عمارة' },
  landscape: { en: 'Landscape', ar: 'مناظر طبيعية' },
  'custom-furniture': { en: 'Custom Furniture', ar: 'أثاث مخصص' },
}

interface CaseStudyProps {
  readonly project: Project
  readonly related: readonly Project[]
  /** The next project in the catalogue, for the footer navigation. */
  readonly next: Project
}

/**
 * A full project case study: editorial hero, spec sheet drawn from the project's
 * own metrics, the challenge/outcome narrative, gallery, an optional 3D-vision
 * vs. delivered Before/After, and onward navigation.
 */
export function CaseStudy({ project, related, next }: CaseStudyProps) {
  const { locale } = useLocale()
  const dictionary = useDictionary()
  const copy = dictionary.portfolio

  const specs = [
    {
      label: dictionary.common.location,
      value: `${project.location.city[locale]}, ${project.location.country[locale]}`,
    },
    { label: dictionary.common.year, value: String(project.year) },
    ...project.metrics.map((metric) => ({ label: metric.label[locale], value: metric.value })),
  ]

  return (
    <article className="flex flex-1 flex-col">
      <header className="relative isolate overflow-hidden">
        <div className="relative aspect-[4/5] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
          <Image
            src={project.cover.src}
            alt={project.cover.alt[locale]}
            fill
            unoptimized
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/10"
          />
          <Container className="absolute inset-x-0 bottom-0 pb-10 sm:pb-14">
            <div className="max-w-3xl">
              <p className="flex items-center gap-3 text-[0.65rem] font-semibold tracking-luxe text-gold uppercase">
                <span className="h-px w-8 bg-gold/50" aria-hidden="true" />
                {CATEGORY_LABELS[project.category][locale]}
              </p>
              <h1 className="mt-4 text-4xl leading-[1.05] xs:text-5xl lg:text-6xl">
                {project.title[locale]}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-alabaster/80 sm:text-base">
                {project.summary[locale]}
              </p>
            </div>
          </Container>
        </div>
      </header>

      <Section>
        <Container className="space-y-16 sm:space-y-20">
          <div>
            <Link
              href={localePath(locale, '/projects')}
              className="inline-flex items-center gap-2 text-xs tracking-wide text-muted transition-colors hover:text-gold"
            >
              <ArrowLeft className="directional-icon h-4 w-4" aria-hidden="true" />
              {copy.backToPortfolio}
            </Link>

            <h2 className="sr-only">{copy.specHeading}</h2>
            <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-3 lg:grid-cols-5">
              {specs.map((spec, index) => (
                <div key={`${spec.label}-${index}`} className="bg-obsidian p-5">
                  <dt className="text-[0.6rem] tracking-luxe text-muted uppercase">{spec.label}</dt>
                  <dd className="mt-2 font-display text-lg text-alabaster">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 flex flex-wrap gap-2">
              {project.disciplines.map((discipline) => (
                <li
                  key={discipline}
                  className="rounded-pill border border-hairline px-3 py-1 text-[0.65rem] text-muted"
                >
                  {DISCIPLINE_LABELS[discipline][locale]}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <h2 className="text-2xl leading-tight lg:text-3xl">{copy.challengeHeading}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {project.challenge[locale]}
              </p>
            </Reveal>
            <Reveal>
              <h2 className="text-2xl leading-tight lg:text-3xl">{copy.outcomeHeading}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {project.outcome[locale]}
              </p>
            </Reveal>
          </div>

          {project.gallery.length > 0 && (
            <div>
              <h2 className="text-2xl leading-tight lg:text-3xl">{copy.galleryHeading}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.gallery.map((image, index) => (
                  <Reveal
                    key={image.src}
                    variants={scaleReveal}
                    className={cn(
                      'relative overflow-hidden rounded-lg border border-hairline bg-obsidian',
                      index === 0 && project.gallery.length > 1
                        ? 'aspect-[16/10] sm:col-span-2'
                        : 'aspect-[4/3]',
                    )}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt[locale]}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 92vw, 46vw"
                      className="object-cover"
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {project.beforeAfter && (
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-12">
              <Reveal className="lg:col-span-5">
                <p className="flex items-center gap-3 text-[0.65rem] font-semibold tracking-luxe text-gold uppercase">
                  <span className="h-px w-8 bg-gold/50" aria-hidden="true" />
                  {copy.eyebrow}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {dictionary.home.projects.subtitle}
                </p>
              </Reveal>
              <div className="lg:col-span-7">
                <BeforeAfterSlider
                  pair={project.beforeAfter}
                  beforeLabel={dictionary.common.before}
                  afterLabel={dictionary.common.after}
                />
              </div>
            </div>
          )}

          {related.length > 0 && (
            <div>
              <h2 className="text-2xl leading-tight lg:text-3xl">{copy.relatedHeading}</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <ProjectCard key={item.slug} project={item} />
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col gap-4 rounded-lg border border-hairline bg-surface/40 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[0.6rem] tracking-luxe text-muted uppercase">{copy.nextProject}</p>
              <p className="mt-1 font-display text-lg text-alabaster">{next.title[locale]}</p>
            </div>
            <ButtonLink variant="secondary" href={localePath(locale, `/projects/${next.slug}`)}>
              {dictionary.actions.viewProject}
              <ArrowRight className="directional-icon h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </article>
  )
}
