import type { Locale, LocalizedText } from '@/core/types'
import type { ServiceId } from '@/features/services/types'

/**
 * NEXORA — Consultation lead funnel domain.
 */

export type ProjectTypeId = 'commercial' | 'residential' | 'hospitality' | 'retail' | 'mixed-use'

export type BudgetTierId = 'essential' | 'signature' | 'prestige' | 'bespoke'

export type TimelineId = 'asap' | 'one-to-three-months' | 'three-to-six-months' | 'six-months-plus'

/** Scope of work — any catalogue service, or a design-only engagement. */
export type ServiceScopeId = ServiceId | 'design-only'

export type ConsultationStepId =
  | 'projectType'
  | 'area'
  | 'scope'
  | 'budget'
  | 'timeline'
  | 'contact'

/** A selectable option rendered as a large, thumb-friendly tile on mobile. */
export interface SelectOption<T extends string> {
  readonly value: T
  readonly label: LocalizedText
  readonly helper?: LocalizedText
}

export interface ConsultationStepDescriptor {
  readonly id: ConsultationStepId
  readonly title: LocalizedText
  readonly subtitle: LocalizedText
}

/** The in-progress state of the multi-step wizard. */
export interface ConsultationDraft {
  readonly projectType: ProjectTypeId | null
  readonly areaSqm: number | null
  readonly scopes: readonly ServiceScopeId[]
  readonly budgetTier: BudgetTierId | null
  readonly timeline: TimelineId | null
  readonly fullName: string
  readonly email: string
  readonly phone: string
  readonly message: string
}

export interface ConsultationLead extends ConsultationDraft {
  readonly id: string
  readonly locale: Locale
  readonly submittedAt: string
}

export interface ConsultationReceipt {
  readonly reference: string
}

/** Data-access port for lead submission. */
export interface ConsultationRepository {
  submit(draft: ConsultationDraft, locale: Locale): Promise<ConsultationReceipt>
}
