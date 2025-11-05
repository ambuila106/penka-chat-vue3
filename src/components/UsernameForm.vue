<template>
  <div class="penka-username">
    <label for="penka-username-input">Ingresa tu nombre o username</label>
    <input
      id="penka-username-input"
      v-model="usernameInput"
      type="text"
      placeholder="p. ej. ambu"
      autocomplete="off"
      @keyup.enter="handleSubmit"
    />
    <button type="button" :disabled="!canSetUsername" @click="handleSubmit">
      Continuar
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

/**
 * UsernameForm Component
 * Single Responsibility: Gestionar la entrada del username del usuario
 */

interface Emits {
  (e: 'username-set', username: string): void
}

const emit = defineEmits<Emits>()

const usernameInput = ref('')

const canSetUsername = computed(() => {
  return usernameInput.value.trim().length > 0
})

function handleSubmit(): void {
  if (!canSetUsername.value) return
  
  const value = usernameInput.value.trim()
  if (!value) return

  emit('username-set', value)
  usernameInput.value = ''
}
</script>

<style scoped>
.penka-username {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
}

.penka-username label {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
}

.penka-username input {
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.penka-username input:focus {
  outline: none;
  border-color: #f97316;
}

.penka-username button {
  align-self: flex-start;
  padding: 8px 12px;
  background: #f97316;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
  font-weight: 500;
}

.penka-username button:hover:not(:disabled) {
  background: #ea580c;
}

.penka-username button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>

