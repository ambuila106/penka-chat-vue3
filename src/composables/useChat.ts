import { ref, watch, computed, nextTick, onMounted, onUnmounted, type Ref } from 'vue'
import type { ChatMessage } from '../types/chat'
import type { IStorageService } from '../services/storage.service'
import { socketService } from '../services/socket.service'

/**
 * useChat Composable
 * Single Responsibility: Gestionar los mensajes del chat
 * Dependency Inversion: Depende de la interfaz IStorageService y SocketService
 */
export function useChat(
  storageService: IStorageService,
  currentUsername: Ref<string>,
  messagesContainerRef: Ref<HTMLElement | null>,
  penkaId: Ref<string>,
  useSocket: boolean = true
) {
  const messages = ref<ChatMessage[]>([])
  const draft = ref('')
  const isConnected = ref(false)

  const canSend = computed(() => {
    if (!draft.value.trim().length) return false
    if (!useSocket) return true // En modo local siempre se puede enviar
    // En modo socket, permitir enviar si hay texto (se validará al enviar)
    return true
  })

  function loadMessages(): void {
    if (useSocket) {
      // Los mensajes se cargan automáticamente desde el servidor
      return
    }
    messages.value = storageService.getMessages()
  }

  function saveMessages(): void {
    if (!useSocket) {
      storageService.saveMessages(messages.value)
    }
  }

  function send(): boolean {
    const text = draft.value.trim()
    if (!text) {
      console.warn('No se puede enviar un mensaje vacío')
      return false
    }

    if (!penkaId.value) {
      console.error('penkaId es requerido para enviar mensajes')
      alert('Error: No se ha configurado la penka. Por favor, recarga la página.')
      return false
    }

    if (useSocket) {
      if (!socketService.connected) {
        console.warn('Socket no conectado, intentando conectar...')
        socketService.connect()
        alert('No estás conectado al servidor. Intentando conectar... Por favor, intenta enviar el mensaje nuevamente en unos segundos.')
        return false
      }

      const newMessage: ChatMessage = {
        id: crypto.randomUUID(),
        text,
        ts: Date.now(),
        user: currentUsername.value || 'usuario',
        penkaId: penkaId.value
      }

      try {
        socketService.sendMessage(newMessage)
        draft.value = ''
        console.log('✅ Mensaje enviado:', newMessage)
        return true
      } catch (error) {
        console.error('Error al enviar mensaje:', error)
        alert('Error al enviar el mensaje. Por favor, intenta nuevamente.')
        return false
      }
    } else {
      // Modo local (localStorage)
      if (!penkaId.value) {
        console.error('penkaId es requerido para enviar mensajes')
        return false
      }

      const newMessage: ChatMessage = {
        id: crypto.randomUUID(),
        text,
        ts: Date.now(),
        user: currentUsername.value || 'usuario',
        penkaId: penkaId.value
      }

      messages.value.push(newMessage)
      draft.value = ''
      return true
    }

    return false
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

  // Configurar Socket.IO si está habilitado
  onMounted(() => {
    if (useSocket) {
      // Conectar al servidor
      socketService.connect()
      isConnected.value = socketService.connected

      // Unirse a la penka cuando se conecte
      const joinPenkaWhenConnected = () => {
        if (socketService.connected && penkaId.value) {
          socketService.joinPenka(penkaId.value)
        }
      }

      // Intentar unirse inmediatamente si ya está conectado
      joinPenkaWhenConnected()

      // Escuchar cuando se conecte para unirse a la penka
      const socket = socketService.getSocket()
      if (socket) {
        socket.on('connect', () => {
          console.log('🟢 Socket conectado desde useChat')
          isConnected.value = true
          joinPenkaWhenConnected()
        })
        
        socket.on('disconnect', () => {
          console.log('🔴 Socket desconectado desde useChat')
          isConnected.value = false
        })
      }

      // Escuchar historial de mensajes
      socketService.onMessagesHistory((historyMessages: ChatMessage[]) => {
        // Filtrar solo mensajes de esta penka (por seguridad)
        const filteredMessages = historyMessages.filter(m => m.penkaId === penkaId.value)
        messages.value = filteredMessages
        scrollToBottom()
      })

      // Escuchar nuevos mensajes
      socketService.onNewMessage((newMessage: ChatMessage) => {
        // Solo agregar si es de esta penka
        if (newMessage.penkaId === penkaId.value) {
          // Evitar duplicados
          if (!messages.value.find(m => m.id === newMessage.id)) {
            messages.value.push(newMessage)
          }
        }
      })

      // Escuchar errores
      socketService.onError((error) => {
        console.error('Error del servidor:', error)
      })

      // Actualizar estado de conexión periódicamente
      const checkConnection = setInterval(() => {
        isConnected.value = socketService.connected
      }, 1000)

      // Watch para cambiar de penka
      const stopWatcher = watch(penkaId, (newPenkaId, oldPenkaId) => {
        if (useSocket && socketService.connected) {
          if (oldPenkaId) {
            socketService.leavePenka(oldPenkaId)
          }
          if (newPenkaId) {
            socketService.joinPenka(newPenkaId)
          }
        }
      })

      onUnmounted(() => {
        clearInterval(checkConnection)
        stopWatcher()
        // Salir de la penka al desmontar
        if (penkaId.value) {
          socketService.leavePenka(penkaId.value)
        }
      })
    } else {
      // Modo local: cargar mensajes desde localStorage
      loadMessages()
    }
  })

  // Auto-guardar mensajes cuando cambian (solo en modo local)
  if (!useSocket) {
    watch(messages, () => {
      saveMessages()
      scrollToBottom()
    }, { deep: true })
  }

  // Scroll automático cuando hay nuevos mensajes
  watch(messages, () => {
    scrollToBottom()
  }, { deep: true })

  return {
    messages,
    draft,
    canSend,
    isConnected,
    loadMessages,
    send,
    isMine,
    scrollToBottom
  }
}

