import type { Locale, LocalizedText } from '@/core/types'

/**
 * NEXORA — AI Chatbot slot (Phase 2)
 * -----------------------------------------------------------------------------
 * This module is deliberately transport-agnostic. Phase 1 ships the UI shell and
 * this contract only. Phase 2 provides a concrete `ChatbotService` (streaming
 * SSE / WebSocket / Server Action) — no existing UI component needs to change.
 */

export type ChatRole = 'user' | 'assistant' | 'system'

export interface ChatMessage {
  readonly id: string
  readonly role: ChatRole
  readonly content: string
  /** ISO-8601. */
  readonly createdAt: string
}

export interface ChatRequest {
  readonly messages: readonly ChatMessage[]
  readonly locale: Locale
  /** Optional grounding context, e.g. the case study the visitor is reading. */
  readonly context?: {
    readonly projectSlug?: string
  }
}

export interface ChatStreamChunk {
  readonly delta: string
  readonly done: boolean
}

export interface ChatSuggestion {
  readonly id: string
  readonly label: LocalizedText
}

/**
 * The streaming contract the Phase 2 backend must satisfy.
 * Implementations yield incremental chunks so the UI can render token-by-token.
 */
export interface ChatbotService {
  send(request: ChatRequest, signal?: AbortSignal): AsyncIterable<ChatStreamChunk>
}

export type ChatbotAvailability = 'available' | 'coming-soon'
