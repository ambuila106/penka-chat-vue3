<template>
  <main>
    <!-- Ejemplo sin props: el componente pedirá el username -->
    <ChatPenka username="testi" penkaName="Chat Penka" />
    
    <!-- Ejemplo con props: username y nombre de penka personalizados -->
    <!-- <ChatPenka username="ambu" penkaName="Mi Penka Personalizada" /> -->
  </main>
  </template>
  
  <script setup lang="ts">
  import { ChatPenka } from './components'
  </script>
  
  <style scoped>
  main {
    padding: 16px;
    font-family: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, "Apple Color Emoji", "Segoe UI Emoji";
  }
  </style>
