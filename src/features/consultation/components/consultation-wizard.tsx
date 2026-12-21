'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, ListChecks, Loader2, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { DURATION, EASE } from '@/core/design/motion'
import { localePath } from '@/core/i18n/config'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import { useBodyScrollLock } from '@/shared/hooks/use-body-scroll-lock'
import { Button, ButtonLink } from '@/shared/ui/button'
import { Container } from '@/shared/ui/container'
import { Section } from '@/shared/ui/section'
import { SectionHeading } from '@/shared/ui/section-heading'
import { cn } from '@/lib/utils/cn'

import { mockConsultationRepository } from '../repository/mock-consultation-repository'
import type { ConsultationReceipt } from '../types'
import { useConsultationWizard, type ConsultationWizardController } from '../hooks/use-consultation-wizard'
import { BriefSummary } from './brief-summary'
import { OptionGrid } from './option-grid'
import { AreaField, ContactFields, FieldError, errorId } from './step-fields'

/**
 * NEXORA — Multi-step consultation wizard
 * -----------------------------------------------------------------------------
 * Six considered steps plus a review screen and a success receipt. All state
 * lives in `useConsultationWizard`; this component only lays the machine out.
 * Mobile-first throughout: full-width answer cells, a progress rail, a sticky
 * desktop brief and a bottom-sheet digest of the brief on small screens.
 */
export function ConsultationWizard() {
  const dictionary = useDictionary()
  const wizard = useConsultationWizard(mockConsultationRepository)
  const [sheetOpen, setSheetOpen] = useState(false)
  useBodyScrollLock(sheetOpen)

  const copy = dictionary.consultation
  const total = wizard.stepCount
  const current = wizard.reviewing ? total : wizard.index + 1

  if (wizard.status === 'success' && wizard.receipt) {
    return <ConsultationSuccess receipt={wizard.receipt} onReset={wizard.reset} />
  }

  return (
    <Section className="relative overflow-hidden">
      <span
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 opacity-40"
      />
      <Container className="relative">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} />

        <div className="mt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[0.7rem] font-semibold tracking-luxe text-gold uppercase">
                {copy.stepPrefix} {current} {copy.ofLabel} {total}
              </p>
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                className="tap-target -me-2 inline-flex items-center gap-2 rounded-pill px-3 text-xs text-muted transition-colors hover:text-gold lg:hidden"
              >
                <ListChecks className="h-4 w-4" aria-hidden="true" />
                {copy.sidebarHeading}
              </button>
            </div>

            <ol className="mt-3 flex gap-1.5" aria-hidden="true">
              {Array.from({ length: total }, (_, step) => (
                <li
                  key={step}
                  className={cn(
                    'h-1 flex-1 rounded-pill transition-colors duration-500 ease-architectural',
                    step < current ? 'bg-gold' : 'bg-hairline',
                  )}
                />
              ))}
            </ol>

            <div className="mt-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={wizard.reviewing ? 'review' : wizard.step.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: DURATION.fast, ease: EASE.ARCHITECTURAL }}
                >
                  {wizard.reviewing ? (
                    <div>
                      <h3 className="text-2xl leading-tight">{copy.reviewHeading}</h3>
                      <p className="mt-2 text-sm text-muted">{copy.summaryTitle}</p>
                      <BriefSummary draft={wizard.draft} className="mt-6" />
                    </div>
                  ) : (
                    <StepBody controller={wizard} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-hairline pt-6">
              <Button
                variant="ghost"
                onClick={wizard.retreat}
                disabled={!wizard.reviewing && wizard.index === 0}
              >
                <ArrowLeft className="directional-icon h-4 w-4" aria-hidden="true" />
                {dictionary.actions.back}
              </Button>

              {wizard.reviewing ? (
                <Button onClick={wizard.submit} disabled={wizard.status === 'submitting'}>
                  {wizard.status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      {copy.sending}
                    </>
                  ) : (
                    <>
                      {dictionary.actions.submit}
                      <ArrowRight className="directional-icon h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </Button>
              ) : (
                <Button onClick={wizard.advance}>
                  {wizard.isLastStep ? copy.reviewHeading : dictionary.actions.next}
                  <ArrowRight className="directional-icon h-4 w-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="glass sticky top-24 rounded-lg border border-gold/15 p-6">
              <p className="flex items-center gap-3 text-[0.65rem] font-semibold tracking-luxe text-gold uppercase">
                <span className="h-px w-6 bg-gold/50" aria-hidden="true" />
                {copy.sidebarHeading}
              </p>
              <BriefSummary draft={wizard.draft} className="mt-5" />
            </div>
          </aside>
        </div>
      </Container>

      <AnimatePresence>
        {sheetOpen && (
          <>
            <motion.button
              key="scrim"
              type="button"
              aria-label={dictionary.actions.closeMenu}
              onClick={() => setSheetOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-drawer bg-obsidian/70 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              key="sheet"
              role="dialog"
              aria-modal="true"
              aria-label={copy.sidebarHeading}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: DURATION.base, ease: EASE.ARCHITECTURAL }}
              style={{ paddingBottom: 'calc(1.5rem + var(--safe-bottom))' }}
              className="glass fixed inset-x-0 bottom-0 z-sheet rounded-t-xl border-t border-gold/15 p-6 lg:hidden"
            >
              <div className="mx-auto mb-5 h-1 w-10 rounded-pill bg-muted-dark" aria-hidden="true" />
              <div className="flex items-center justify-between">
                <p className="text-[0.65rem] font-semibold tracking-luxe text-gold uppercase">
                  {copy.sidebarHeading}
                </p>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label={dictionary.actions.closeMenu}
                  className="tap-target -me-2 inline-flex items-center justify-center rounded-pill text-muted transition-colors hover:text-alabaster"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <BriefSummary draft={wizard.draft} className="mt-5" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </Section>
  )
}

function StepShell({
  question,
  help,
  children,
}: {
  readonly question: string
  readonly help: string
  readonly children: ReactNode
}) {
  return (
    <div>
      <h3 className="text-2xl leading-tight">{question}</h3>
      <p className="mt-2 text-sm text-muted">{help}</p>
      <div className="mt-6">{children}</div>
    </div>
  )
}

/** Renders the control that matches the current step's kind. */
function StepBody({ controller }: { readonly controller: ConsultationWizardController }) {
  const { locale } = useLocale()
  const { step, draft, errors, patch, toggleScope } = controller
  const question = step.question[locale]
  const help = step.help[locale]

  switch (step.id) {
    case 'projectType':
      return (
        <StepShell question={question} help={help}>
          <OptionGrid
            options={step.options}
            selected={draft.projectType ? [draft.projectType] : []}
            onSelect={(value) => patch({ projectType: value })}
            describedBy={errors.projectType ? errorId('projectType') : undefined}
          />
          <FieldError id={errorId('projectType')} message={errors.projectType} />
        </StepShell>
      )
    case 'area':
      return (
        <StepShell question={question} help={help}>
          <AreaField
            value={draft.areaSqm}
            error={errors.areaSqm}
            onChange={(value) => patch({ areaSqm: value })}
          />
        </StepShell>
      )
    case 'scope':
      return (
        <StepShell question={question} help={help}>
          <OptionGrid
            multiple
            options={step.options}
            selected={draft.scopes}
            onSelect={toggleScope}
            describedBy={errors.scopes ? errorId('scopes') : undefined}
          />
          <FieldError id={errorId('scopes')} message={errors.scopes} />
        </StepShell>
      )
    case 'budget':
      return (
        <StepShell question={question} help={help}>
          <OptionGrid
            options={step.options}
            selected={draft.budgetTier ? [draft.budgetTier] : []}
            onSelect={(value) => patch({ budgetTier: value })}
            describedBy={errors.budgetTier ? errorId('budgetTier') : undefined}
          />
          <FieldError id={errorId('budgetTier')} message={errors.budgetTier} />
        </StepShell>
      )
    case 'timeline':
      return (
        <StepShell question={question} help={help}>
          <OptionGrid
            options={step.options}
            selected={draft.timeline ? [draft.timeline] : []}
            onSelect={(value) => patch({ timeline: value })}
            describedBy={errors.timeline ? errorId('timeline') : undefined}
          />
          <FieldError id={errorId('timeline')} message={errors.timeline} />
        </StepShell>
      )
    case 'contact':
      return (
        <StepShell question={question} help={help}>
          <ContactFields draft={draft} errors={errors} patch={patch} />
        </StepShell>
      )
    default:
      return null
  }
}

function ConsultationSuccess({
  receipt,
  onReset,
}: {
  readonly receipt: ConsultationReceipt
  readonly onReset: () => void
}) {
  const dictionary = useDictionary()
  const { locale } = useLocale()
  const copy = dictionary.consultation

  return (
    <Section>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.base, ease: EASE.ARCHITECTURAL }}
          className="mx-auto max-w-xl rounded-lg border border-gold/20 bg-surface/40 p-8 text-center"
        >
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-pill border border-gold/40 bg-gold/10 text-gold">
            <Check className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-6 text-2xl leading-tight">{copy.successTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{copy.successBody}</p>

          <div className="mt-6 rounded-md border border-hairline bg-obsidian/60 p-4">
            <p className="text-[0.6rem] tracking-luxe text-muted uppercase">
              {copy.referenceLabel}
            </p>
            <p className="mt-1 font-display text-xl text-gold">{receipt.reference}</p>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <Button variant="secondary" onClick={onReset}>
              {copy.startOver}
            </Button>
            <ButtonLink variant="ghost" href={localePath(locale, '/projects')}>
              {dictionary.actions.viewAllProjects}
            </ButtonLink>
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}
