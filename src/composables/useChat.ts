import { ref, watch, computed, nextTick, type Ref } from 'vue'
import type { ChatMessage } from '../types/chat'
import type { IStorageService } from '../services/storage.service'

/**
 * useChat Composable
 * Single Responsibility: Gestionar los mensajes del chat
 * Dependency Inversion: Depende de la interfaz IStorageService
 */
export function useChat(
  storageService: IStorageService,
  currentUsername: Ref<string>,
  messagesContainerRef: Ref<HTMLElement | null>
) {
  const messages = ref<ChatMessage[]>([])
  const draft = ref('')

  const canSend = computed(() => {
    return draft.value.trim().length > 0
  })

  function loadMessages(): void {
    messages.value = storageService.getMessages()
  }

  function saveMessages(): void {
    storageService.saveMessages(messages.value)
  }

  function send(): boolean {
    const text = draft.value.trim()
    if (!text) return false

    const newMessage: ChatMessage = {
      id: crypto.randomUUID(),
      text,
      ts: Date.now(),
      user: currentUsername.value || 'usuario'
    }

    messages.value.push(newMessage)
    draft.value = ''
    return true
  }

  function isMine(message: ChatMessage): boolean {
    return message.user === currentUsername.value
  }

  function scrollToBottom(): void {
    nextTick(() => {
      const el = messagesContainerRef.value
      if (el) {
        el.scrollTop = el.scrollHeight
      }
    })
  }

  // Auto-guardar mensajes cuando cambian
  watch(messages, () => {
    saveMessages()
    scrollToBottom()
  }, { deep: true })

  return {
    messages,
    draft,
    canSend,
    loadMessages,
    send,
    isMine,
    scrollToBottom
  }
}

