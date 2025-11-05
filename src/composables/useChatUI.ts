import { ref, watch, onMounted } from 'vue'
import type { IStorageService } from '../services/storage.service'

/**
 * useChatUI Composable
 * Single Responsibility: Gestionar el estado de UI (abierto/cerrado)
 */
export function useChatUI(storageService: IStorageService) {
  const isOpen = ref(false)

  function loadState(): void {
    isOpen.value = storageService.getIsOpen()
  }

  function saveState(): void {
    storageService.saveIsOpen(isOpen.value)
  }

  function toggleOpen(): void {
    isOpen.value = !isOpen.value
  }

  function open(): void {
    isOpen.value = true
  }

  function close(): void {
    isOpen.value = false
  }

  // Auto-guardar cuando cambia el estado
  watch(isOpen, () => {
    saveState()
  })

  onMounted(() => {
    loadState()
  })

  return {
    isOpen,
    toggleOpen,
    open,
    close
  }
}

