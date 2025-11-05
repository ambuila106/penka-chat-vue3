/**
 * Penka Chat Vue3 - Librería de chat grupal
 * Entry point para la librería
 */

export { default as ChatPenka } from './components/ChatPenka.vue'
export { default as UsernameForm } from './components/UsernameForm.vue'

// Exportar composables
export { useChat, useUsername, useChatUI } from './composables'

// Exportar servicios
export { storageService, LocalStorageService, type IStorageService } from './services'

// Exportar utilidades
export { formatTime, formatDate, formatDateTime } from './utils'

// Exportar tipos
export type { ChatMessage } from './types/chat'

// Importar estilos
import './styles/chat.css'

