import type { Metadata } from 'next'

import { getDictionary } from '@/core/i18n'
import { defaultLocale, isLocale } from '@/core/i18n/config'
import { ConsultationWizard } from '@/features/consultation/components/consultation-wizard'

/**
 * Consultation — the six-step commissioning wizard.
 * The page is a thin server shell; the wizard is a client island that owns its
 * own step machine and talks to the intake repository directly.
 */
export async function generateMetadata({
  params,
}: PageProps<'/[locale]/consultation'>): Promise<Metadata> {
  const { locale } = await params
  const activeLocale = isLocale(locale) ? locale : defaultLocale
  const dictionary = getDictionary(activeLocale)

  return {
    title: dictionary.consultation.title,
    description: dictionary.consultation.subtitle,
    alternates: {
      canonical: `/${activeLocale}/consultation`,
      languages: {
        en: '/en/consultation',
        ar: '/ar/consultation',
        'x-default': '/en/consultation',
      },
    },
  }
}

export default function ConsultationPage() {
  return (
    <main className="flex flex-1 flex-col">
      <ConsultationWizard />
    </main>
  )
}
