'use client'

import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import { cn } from '@/lib/utils/cn'

import { CONSULTATION_STEPS, findOptionLabel } from '../config/steps'
import type { ConsultationDraft } from '../types'

const AREA_FORMATTER = new Intl.NumberFormat('en-US')

interface BriefSummaryProps {
  readonly draft: ConsultationDraft
  readonly className?: string
}

/**
 * Read-only digest of the brief so far. Shared by the desktop sidebar, the
 * mobile bottom sheet and the review screen — one rendering of the answers, so
 * they can never drift apart.
 */
export function BriefSummary({ draft, className }: BriefSummaryProps) {
  const { locale } = useLocale()
  const dictionary = useDictionary()
  const empty = '—'
  const join = locale === 'ar' ? '، ' : ', '

  const rows = CONSULTATION_STEPS.map((step) => {
    let answer: string = empty

    switch (step.id) {
      case 'projectType':
        answer = draft.projectType
          ? findOptionLabel(step.options, draft.projectType, locale)
          : empty
        break
      case 'area':
        answer =
          draft.areaSqm !== null
            ? `${AREA_FORMATTER.format(draft.areaSqm)} ${dictionary.consultation.areaUnit}`
            : empty
        break
      case 'scope':
        answer = draft.scopes.length
          ? draft.scopes.map((value) => findOptionLabel(step.options, value, locale)).join(join)
          : empty
        break
      case 'budget':
        answer = draft.budgetTier
          ? findOptionLabel(step.options, draft.budgetTier, locale)
          : empty
        break
      case 'timeline':
        answer = draft.timeline ? findOptionLabel(step.options, draft.timeline, locale) : empty
        break
      case 'contact':
        answer =
          [draft.fullName, draft.email, draft.phone].filter((value) => value.trim()).join(' · ') ||
          empty
        break
      default:
        answer = empty
    }

    return { id: step.id, question: step.question[locale], answer }
  })

  return (
    <dl className={cn('flex flex-col', className)}>
      {rows.map((row) => (
        <div
          key={row.id}
          className="flex flex-col gap-1 border-b border-hairline py-3 first:pt-0 last:border-b-0 last:pb-0"
        >
          <dt className="text-[0.6rem] tracking-luxe text-muted uppercase">{row.question}</dt>
          <dd className="text-sm leading-relaxed text-alabaster">{row.answer}</dd>
        </div>
      ))}
    </dl>
  )
}
