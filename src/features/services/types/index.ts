import type { LocalizedText } from '@/core/types'

/**
 * NEXORA — Services & turnkey process domain.
 */

export type ServiceId =
  | 'commercial-office'
  | 'retail'
  | 'hospitality'
  | 'luxury-residential'
  | 'landscape'
  | 'custom-furniture'
  | 'turnkey-management'

/** Lucide icon names kept as a closed union so the icon registry stays exhaustive. */
export type ServiceIcon =
  | 'Building'
  | 'ShoppingBag'
  | 'Hotel'
  | 'Home'
  | 'Trees'
  | 'Armchair'
  | 'ClipboardCheck'

export interface Service {
  readonly id: ServiceId
  readonly title: LocalizedText
  readonly description: LocalizedText
  readonly capabilities: readonly LocalizedText[]
  readonly icon: ServiceIcon
  readonly order: number
}

/** A step in the 6-stage turnkey execution workflow. */
export interface ProcessStep {
  readonly id: string
  /** 1-indexed position in the workflow. */
  readonly index: number
  readonly title: LocalizedText
  readonly description: LocalizedText
  readonly deliverables: readonly LocalizedText[]
  readonly durationLabel: LocalizedText
}

/** Data-access port for the services catalogue and process timeline. */
export interface ServiceRepository {
  listServices(): Promise<readonly Service[]>
  listProcess(): Promise<readonly ProcessStep[]>
}
