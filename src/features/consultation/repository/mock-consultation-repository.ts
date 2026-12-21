import type { ConsultationRepository, ConsultationDraft, ConsultationReceipt } from '../types'

/**
 * NEXORA — Consultation intake (mock implementation of `ConsultationRepository`)
 * -----------------------------------------------------------------------------
 * Stands in for the studio's CRM endpoint. It resolves after a short delay so the
 * wizard exercises its pending/skeleton state, and returns a deterministic,
 * human-quotable reference derived from the brief. Replacing this with a real
 * `fetch`/server action is the entire integration — the wizard never changes.
 */

const REFERENCE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

/** FNV-1a → 6-character base-32 style reference (no ambiguous glyphs). */
function buildReference(seed: string): string {
  let hash = 0x811c9dc5
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index)
    hash = Math.imul(hash, 0x01000193)
  }
  let value = hash >>> 0
  let reference = ''
  for (let index = 0; index < 6; index += 1) {
    reference += REFERENCE_ALPHABET[value % REFERENCE_ALPHABET.length]
    value = Math.floor(value / REFERENCE_ALPHABET.length)
  }
  return reference
}

export const mockConsultationRepository: ConsultationRepository = {
  async submit(draft: ConsultationDraft, locale): Promise<ConsultationReceipt> {
    // Simulate the network round-trip to the intake service.
    await new Promise((resolve) => setTimeout(resolve, 900))

    // A deterministic, human-quotable reference derived from the brief itself.
    const seed = [
      locale,
      draft.email,
      draft.phone,
      draft.projectType,
      draft.budgetTier,
      draft.timeline,
      draft.areaSqm,
    ].join('|')

    return { reference: `NX-${buildReference(seed)}` }
  },
}
