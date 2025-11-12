<template>
  <div class="penka-chat-root">
    <button
      class="penka-fab"
      type="button"
      aria-label="Abrir chat"
      @click="toggleOpen"
    >
      <span v-if="!isOpen" class="penka-fab-text">Chat</span>
      <span v-else class="penka-close">✖️</span>
    </button>

    <section
      v-show="isOpen"
      class="penka-panel"
      role="dialog"
      aria-label="Chat Penka"
      aria-modal="false"
    >
      <header class="penka-header">
        <div class="penka-header-content">
          <span class="penka-header-text">Chat by</span>
          <img :src="iconUrl" alt="Penka" class="penka-header-logo" />
          <span class="penka-header-separator">-</span>
          <span class="penka-header-name">{{ penkaName || penka.name || 'Chat Penka' }}</span>
        </div>
        <div class="penka-connection-status" :class="{ connected: isConnected }">
          <span v-if="isConnected">🟢</span>
          <span v-else>🔴</span>
        </div>
      </header>

      <UsernameForm
        v-if="showUsernameForm"
        @username-set="handleUsernameSet"
      />

      <div v-else ref="listRef" class="penka-messages" aria-live="polite">
        <div
          v-for="m in messages"
          :key="m.id"
          :class="['penka-message', isMine(m) ? 'mine' : 'other']"
        >
          <div v-if="!isMine(m)" class="penka-sender">{{ m.user || 'usuario' }}</div>
          <div :class="['penka-bubble', isMine(m) ? 'mine' : 'other']">
            <div class="penka-text">{{ m.text }}</div>
            <div class="penka-meta">{{ formatTime(m.ts) }}</div>
          </div>
        </div>
        <div v-if="messages.length === 0" class="penka-empty">Escribe tu primer mensaje…</div>
      </div>

      <form class="penka-input" @submit.prevent="handleSend">
        <input
          v-model="draft"
          type="text"
          autocomplete="off"
          placeholder="Escribe un mensaje"
          aria-label="Mensaje"
          :disabled="showUsernameForm"
        />
        <button type="submit" :disabled="!canSend || showUsernameForm">Enviar</button>
      </form>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useChat, useUsername, useChatUI } from '../composables'
import { storageService } from '../services'
import { formatTime } from '../utils'
import type { Penka } from '../types/chat'
import UsernameForm from './UsernameForm.vue'
import iconUrl from '../assets/icon.png'
import '../styles/chat.css'

interface Props {
  username?: string
  penka: Penka
  penkaName?: string
}

const props = withDefaults(defineProps<Props>(), {
  username: undefined,
  penkaName: undefined
})

// Inicializar composables
const { isOpen, toggleOpen } = useChatUI(storageService)
const { username: usernameFromComposable, needsUsername, resetUsername, setUsername } = useUsername()

// Usar el username del prop si está disponible, sino usar el del composable
const currentUsername = computed(() => props.username || usernameFromComposable.value)

// Si viene username por prop, no necesita el formulario
const showUsernameForm = computed(() => {
  return !props.username && needsUsername.value
})

const listRef = ref<HTMLDivElement | null>(null)
const penkaId = computed(() => props.penka.id)
const { messages, draft, canSend, isConnected, loadMessages, send, isMine, scrollToBottom } = useChat(
  storageService,
  currentUsername,
  listRef,
  penkaId,
  true // useSocket = true
)

// Handlers
function handleUsernameSet(enteredUsername: string): void {
  // Establecer el username usando el composable
  if (setUsername(enteredUsername)) {
    // Hacer scroll cuando el componente se monte
    nextTick(() => {
      scrollToBottom()
    })
  }
}

function handleSend(): void {
  if (send()) {
    // El scroll se hace automáticamente en el watch de messages
  }
}

// Lifecycle
onMounted(() => {
  // loadMessages() ya no es necesario, se carga automáticamente desde el servidor
  
  // Si no viene username por prop, pedirlo en cada carga de página
  if (!props.username) {
    resetUsername()
  }
  
  nextTick(() => {
    scrollToBottom()
  })
})

// Watch para actualizar el username cuando cambie el prop
watch(() => props.username, (newUsername) => {
  if (newUsername) {
    // Si viene username por prop, actualizar el composable
    setUsername(newUsername)
  }
})
</script>

<style scoped>
/* Estilos específicos del componente si los hay */
/* Los estilos principales están en ../styles/chat.css */
</style>
