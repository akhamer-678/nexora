'use client'

import { useCallback, useReducer } from 'react'

import type { Dictionary } from '@/core/i18n/types'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import { CONSULTATION_STEPS } from '../config/steps'
import type {
  ConsultationDraft,
  ConsultationReceipt,
  ConsultationRepository,
  ConsultationStepId,
  ServiceScopeId,
} from '../types'

/**
 * NEXORA — Consultation wizard state machine
 * -----------------------------------------------------------------------------
 * All step, draft and submission state lives in one reducer so the wizard view
 * stays declarative. Validation is a pure function of the step id and the draft,
 * which keeps the "can I advance?" question testable and out of the render path.
 */

export type ConsultationField = keyof ConsultationDraft
export type WizardErrors = Partial<Record<ConsultationField, string>>
export type WizardStatus = 'idle' | 'submitting' | 'success'

interface WizardState {
  readonly index: number
  readonly reviewing: boolean
  readonly draft: ConsultationDraft
  readonly errors: WizardErrors
  readonly status: WizardStatus
  readonly receipt: ConsultationReceipt | null
}

const INITIAL_DRAFT: ConsultationDraft = {
  projectType: null,
  areaSqm: null,
  scopes: [],
  budgetTier: null,
  timeline: null,
  fullName: '',
  email: '',
  phone: '',
  message: '',
}

const INITIAL_STATE: WizardState = {
  index: 0,
  reviewing: false,
  draft: INITIAL_DRAFT,
  errors: {},
  status: 'idle',
  receipt: null,
}

type WizardAction =
  | { readonly type: 'patch'; readonly patch: Partial<ConsultationDraft> }
  | { readonly type: 'toggleScope'; readonly value: ServiceScopeId }
  | { readonly type: 'setErrors'; readonly errors: WizardErrors }
  | { readonly type: 'next' }
  | { readonly type: 'back' }
  | { readonly type: 'review' }
  | { readonly type: 'unreview' }
  | { readonly type: 'submitting' }
  | { readonly type: 'success'; readonly receipt: ConsultationReceipt }
  | { readonly type: 'reset' }

function reducer(state: WizardState, action: WizardAction): WizardState {
  switch (action.type) {
    case 'patch':
      return { ...state, draft: { ...state.draft, ...action.patch } }
    case 'toggleScope': {
      const selected = state.draft.scopes.includes(action.value)
      const scopes = selected
        ? state.draft.scopes.filter((value) => value !== action.value)
        : [...state.draft.scopes, action.value]
      return { ...state, draft: { ...state.draft, scopes } }
    }
    case 'setErrors':
      return { ...state, errors: action.errors }
    case 'next':
      return {
        ...state,
        index: Math.min(state.index + 1, CONSULTATION_STEPS.length - 1),
        errors: {},
      }
    case 'back':
      return { ...state, index: Math.max(state.index - 1, 0), errors: {} }
    case 'review':
      return { ...state, reviewing: true, errors: {} }
    case 'unreview':
      return { ...state, reviewing: false, errors: {} }
    case 'submitting':
      return { ...state, status: 'submitting' }
    case 'success':
      return { ...state, status: 'success', receipt: action.receipt }
    case 'reset':
      return INITIAL_STATE
    default:
      return state
  }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^\+?[\d\s()-]{7,}$/

type ErrorMessages = Dictionary['consultation']['errors']

/** Pure per-step validation. Returns an empty object when the step is satisfied. */
function validateStep(
  id: ConsultationStepId,
  draft: ConsultationDraft,
  messages: ErrorMessages,
): WizardErrors {
  switch (id) {
    case 'projectType':
      return draft.projectType ? {} : { projectType: messages.required }
    case 'area':
      return draft.areaSqm !== null && draft.areaSqm > 0 ? {} : { areaSqm: messages.required }
    case 'scope':
      return draft.scopes.length > 0 ? {} : { scopes: messages.required }
    case 'budget':
      return draft.budgetTier ? {} : { budgetTier: messages.required }
    case 'timeline':
      return draft.timeline ? {} : { timeline: messages.required }
    case 'contact': {
      const errors: WizardErrors = {}
      if (!draft.fullName.trim()) errors.fullName = messages.required
      if (!draft.email.trim()) errors.email = messages.required
      else if (!EMAIL_PATTERN.test(draft.email.trim())) errors.email = messages.email
      if (!draft.phone.trim()) errors.phone = messages.required
      else if (!PHONE_PATTERN.test(draft.phone.trim())) errors.phone = messages.phone
      return errors
    }
    default:
      return {}
  }
}

export interface ConsultationWizardController {
  readonly index: number
  readonly stepCount: number
  readonly step: (typeof CONSULTATION_STEPS)[number]
  readonly reviewing: boolean
  readonly isLastStep: boolean
  readonly draft: ConsultationDraft
  readonly errors: WizardErrors
  readonly status: WizardStatus
  readonly receipt: ConsultationReceipt | null
  patch: (patch: Partial<ConsultationDraft>) => void
  toggleScope: (value: ServiceScopeId) => void
  /** Validates the current step, then advances or opens the review screen. */
  advance: () => void
  retreat: () => void
  submit: () => Promise<void>
  reset: () => void
}

export function useConsultationWizard(
  repository: ConsultationRepository,
): ConsultationWizardController {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE)
  const dictionary = useDictionary()
  const { locale } = useLocale()

  const messages = dictionary.consultation.errors
  const stepCount = CONSULTATION_STEPS.length
  const step = CONSULTATION_STEPS[state.index]

  const patch = useCallback((next: Partial<ConsultationDraft>) => {
    dispatch({ type: 'patch', patch: next })
  }, [])

  const toggleScope = useCallback((value: ServiceScopeId) => {
    dispatch({ type: 'toggleScope', value })
  }, [])

  const advance = useCallback(() => {
    const errors = validateStep(step.id, state.draft, messages)
    if (Object.keys(errors).length > 0) {
      dispatch({ type: 'setErrors', errors })
      return
    }
    dispatch({ type: step.id === 'contact' ? 'review' : 'next' })
  }, [step.id, state.draft, messages])

  const retreat = useCallback(() => {
    dispatch({ type: state.reviewing ? 'unreview' : 'back' })
  }, [state.reviewing])

  const submit = useCallback(async () => {
    dispatch({ type: 'submitting' })
    const receipt = await repository.submit(state.draft, locale)
    dispatch({ type: 'success', receipt })
  }, [repository, state.draft, locale])

  const reset = useCallback(() => {
    dispatch({ type: 'reset' })
  }, [])

  return {
    index: state.index,
    stepCount,
    step,
    reviewing: state.reviewing,
    isLastStep: state.index === stepCount - 1,
    draft: state.draft,
    errors: state.errors,
    status: state.status,
    receipt: state.receipt,
    patch,
    toggleScope,
    advance,
    retreat,
    submit,
    reset,
  }
}
