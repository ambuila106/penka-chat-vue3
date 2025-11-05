import type { ChatMessage } from '../types/chat'

/**
 * Storage Service - Repository Pattern
 * Single Responsibility: Manejar todas las operaciones de localStorage
 * Dependency Inversion: Puede ser extendido para otros tipos de storage
 */
export interface IStorageService {
  getMessages(): ChatMessage[]
  saveMessages(messages: ChatMessage[]): void
  getIsOpen(): boolean
  saveIsOpen(isOpen: boolean): void
}

export class LocalStorageService implements IStorageService {
  private readonly MESSAGES_KEY = 'penka.chat.messages'
  private readonly OPEN_KEY = 'penka.chat.open'

  getMessages(): ChatMessage[] {
    try {
      const raw = localStorage.getItem(this.MESSAGES_KEY)
      if (!raw) return []
      
      const parsed: ChatMessage[] = JSON.parse(raw)
      // Migración: mensajes antiguos sin user
      return parsed.map(m => ({ ...m, user: m.user || 'usuario' }))
    } catch {
      return []
    }
  }

  saveMessages(messages: ChatMessage[]): void {
    try {
      localStorage.setItem(this.MESSAGES_KEY, JSON.stringify(messages))
    } catch (error) {
      console.warn('Failed to save messages to localStorage', error)
    }
  }

  getIsOpen(): boolean {
    try {
      return localStorage.getItem(this.OPEN_KEY) === '1'
    } catch {
      return false
    }
  }

  saveIsOpen(isOpen: boolean): void {
    try {
      localStorage.setItem(this.OPEN_KEY, isOpen ? '1' : '0')
    } catch (error) {
      console.warn('Failed to save open state to localStorage', error)
    }
  }
}

// Singleton instance
export const storageService = new LocalStorageService()

