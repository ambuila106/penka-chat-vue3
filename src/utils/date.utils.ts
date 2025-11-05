/**
 * Date Utilities
 * Single Responsibility: Formateo de fechas y horas
 */
export function formatTime(ts: number): string {
  const date = new Date(ts)
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export function formatDate(ts: number): string {
  const date = new Date(ts)
  return date.toLocaleDateString()
}

export function formatDateTime(ts: number): string {
  const date = new Date(ts)
  return date.toLocaleString()
}

