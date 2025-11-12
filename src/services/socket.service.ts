import { io, type Socket } from 'socket.io-client'
import type { ChatMessage } from '../types/chat'

export class SocketService {
  private socket: Socket | null = null
  private isConnected = false
  private serverUrl: string

  constructor(serverUrl: string = 'http://localhost:3000') {
    this.serverUrl = serverUrl
  }

  setServerUrl(url: string): void {
    if (this.socket?.connected) {
      console.warn('Socket ya está conectado. Desconecta antes de cambiar la URL.')
      return
    }
    this.serverUrl = url
  }

  connect(): void {
    if (this.socket?.connected) {
      return
    }

    this.socket = io(this.serverUrl, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    })

    this.socket.on('connect', () => {
      this.isConnected = true
      console.log('✅ Conectado al servidor Socket.IO')
    })

    this.socket.on('disconnect', (reason) => {
      this.isConnected = false
      console.log('❌ Desconectado del servidor:', reason)
    })

    this.socket.on('connect_error', (error) => {
      console.error('❌ Error de conexión:', error)
      this.isConnected = false
    })
  }

  joinPenka(penkaId: string): void {
    if (!this.socket || !this.isConnected) {
      console.warn('Socket no conectado, no se puede unir a penka')
      return
    }
    this.socket.emit('penka:join', penkaId)
  }

  leavePenka(penkaId: string): void {
    if (!this.socket || !this.isConnected) {
      return
    }
    this.socket.emit('penka:leave', penkaId)
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
      this.isConnected = false
    }
  }

  onMessagesHistory(callback: (messages: ChatMessage[]) => void): void {
    if (!this.socket) return
    this.socket.on('messages:history', callback)
  }

  onNewMessage(callback: (message: ChatMessage) => void): void {
    if (!this.socket) return
    this.socket.on('message:new', callback)
  }

  onError(callback: (error: { message: string }) => void): void {
    if (!this.socket) return
    this.socket.on('error', callback)
  }

  sendMessage(message: ChatMessage): void {
    if (!this.socket) {
      console.error('Socket no inicializado')
      throw new Error('Socket no inicializado. Por favor, recarga la página.')
    }
    
    if (!this.isConnected || !this.socket.connected) {
      console.error('Socket no conectado', {
        isConnected: this.isConnected,
        socketConnected: this.socket.connected
      })
      throw new Error('No estás conectado al servidor. Por favor, espera unos segundos e intenta nuevamente.')
    }
    
    console.log('📤 Enviando mensaje:', message)
    this.socket.emit('message:send', message)
  }

  get connected(): boolean {
    return this.isConnected && this.socket?.connected === true
  }

  getSocket(): Socket | null {
    return this.socket
  }
}

// Singleton instance
export const socketService = new SocketService(
  import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000'
)

