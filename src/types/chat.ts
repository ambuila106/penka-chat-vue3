export interface ChatMessage {
  id: string
  text: string
  ts: number
  user?: string
}

export interface StorageKeys {
  messages: string
  open: string
}

