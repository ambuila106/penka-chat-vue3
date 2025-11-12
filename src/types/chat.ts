export interface ChatMessage {
  id: string
  text: string
  ts: number
  user?: string
  penkaId: string
}

export interface Penka {
  id: string
  name?: string
}

export interface StorageKeys {
  messages: string
  open: string
}

