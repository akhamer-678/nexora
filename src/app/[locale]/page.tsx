import { ClientsSection } from '@/features/home/components/clients-section'
import { CtaSection } from '@/features/home/components/cta-section'
import { FeaturedProjectsSection } from '@/features/home/components/featured-projects-section'
import { HeroSection } from '@/features/home/components/hero-section'
import { PhilosophySection } from '@/features/home/components/philosophy-section'
import { ServicesSection } from '@/features/home/components/services-section'
import { TestimonialsSection } from '@/features/home/components/testimonials-section'
import { mockHomeRepository } from '@/features/home/repository/mock-home-repository'
import { mockProjectRepository } from '@/features/projects/repository/mock-project-repository'
import { mockServiceRepository } from '@/features/services/repository/mock-service-repository'
import { defaultLocale, isLocale } from '@/core/i18n/config'
import { architecturalFirm, webSite } from '@/lib/seo/structured-data'
import { JsonLd } from '@/shared/ui/json-ld'

/**
 * Home — the flagship landing experience.
 * -----------------------------------------------------------------------------
 * A server component: all data is resolved through the feature repository ports
 * at build time (fully static), then handed to interactive client sections that
 * own the motion and touch behaviour. Swapping a mock repository for a CMS
 * adapter changes nothing here. The active locale is validated and provided by
 * the `[locale]` layout, so the sections localize themselves from context.
 */
export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params
  const activeLocale = isLocale(locale) ? locale : defaultLocale

  const [home, services, featuredProjects] = await Promise.all([
    mockHomeRepository.getContent(),
    mockServiceRepository.listServices(),
    mockProjectRepository.listFeatured(),
  ])

  return (
    <>
      <JsonLd data={[webSite(activeLocale), architecturalFirm(activeLocale)]} />

      <main className="flex flex-1 flex-col">
        <HeroSection />
        <PhilosophySection stats={home.stats} />
        <ServicesSection services={services} />
        <FeaturedProjectsSection projects={featuredProjects} />
        <ClientsSection clients={home.clients} />
        <TestimonialsSection testimonials={home.testimonials} />
        <CtaSection />
      </main>
    </>
  )
}
