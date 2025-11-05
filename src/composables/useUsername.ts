import { ref, watch, computed } from 'vue'
import type { Ref } from 'vue'

/**
 * useUsername Composable
 * Single Responsibility: Gestionar el estado y validación del username
 */
export function useUsername() {
  const username = ref('')
  const usernameInput = ref('')
  const needsUsername = ref(true)

  const canSetUsername = computed(() => {
    return usernameInput.value.trim().length > 0
  })

  watch(usernameInput, (newValue) => {
    // Validación adicional si es necesario
  })

  function setUsername(inputValue?: string): boolean {
    const value = inputValue?.trim() || usernameInput.value.trim()
    if (!value) return false

    username.value = value
    needsUsername.value = false
    return true
  }

  function resetUsername(): void {
    username.value = ''
    usernameInput.value = ''
    needsUsername.value = true
  }

  return {
    username,
    usernameInput,
    needsUsername,
    canSetUsername,
    setUsername,
    resetUsername
  }
}

