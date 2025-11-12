# @penka/chat-vue3

Componente de chat grupal flotante para Vue 3 con Socket.IO y soporte para múltiples penkas.

## Instalación

```bash
npm install @penka/chat-vue3 socket.io-client
```

## Requisitos

- Vue 3
- socket.io-client ^4.8.0
- Backend con Socket.IO configurado (ver [penka-chat-node](https://github.com/tu-usuario/penka-chat-node))

## Uso Básico

```vue
<template>
  <ChatPenka 
    :penka="{ id: 'penka-1', name: 'Mi Penka' }"
    username="usuario1"
  />
</template>

<script setup>
import { ChatPenka } from '@penka/chat-vue3'
import '@penka/chat-vue3/style'
</script>
```

## Configuración

### Variable de Entorno

Configura la URL del servidor Socket.IO:

```bash
# .env
VITE_SOCKET_URL=http://localhost:3000
```

O en producción:
```bash
VITE_SOCKET_URL=https://tu-backend.com
```

### Configuración Manual

También puedes configurar la URL del servidor programáticamente:

```typescript
import { socketService } from '@penka/chat-vue3'

// Configurar URL del servidor
socketService.setServerUrl('https://tu-backend.com')
socketService.connect()
```

## Props del Componente

### ChatPenka

| Prop | Tipo | Requerido | Descripción |
|------|------|-----------|-------------|
| `penka` | `Penka` | ✅ | Objeto con `id` y opcional `name` |
| `username` | `string` | ❌ | Nombre de usuario (si no se proporciona, se pedirá) |
| `penkaName` | `string` | ❌ | Nombre alternativo para mostrar (sobrescribe `penka.name`) |

### Tipo Penka

```typescript
interface Penka {
  id: string
  name?: string
}
```

## Ejemplos

### Múltiples Penkas

```vue
<template>
  <div>
    <ChatPenka 
      :penka="{ id: 'penka-1', name: 'Penka 1' }"
      username="usuario1"
    />
    <ChatPenka 
      :penka="{ id: 'penka-2', name: 'Penka 2' }"
      username="usuario1"
    />
  </div>
</template>
```

### Sin Username (se pedirá al usuario)

```vue
<template>
  <ChatPenka :penka="{ id: 'penka-1' }" />
</template>
```

## API

### Componentes

- `ChatPenka` - Componente principal del chat
- `UsernameForm` - Formulario para ingresar username

### Composables

- `useChat` - Gestiona los mensajes del chat
- `useUsername` - Gestiona el username del usuario
- `useChatUI` - Gestiona el estado de apertura/cierre

### Servicios

- `socketService` - Servicio de Socket.IO
- `storageService` - Servicio de almacenamiento local

### Utilidades

- `formatTime(timestamp)` - Formatea un timestamp a hora
- `formatDate(timestamp)` - Formatea un timestamp a fecha
- `formatDateTime(timestamp)` - Formatea un timestamp a fecha y hora

## Características

- ✅ Chat en tiempo real con Socket.IO
- ✅ Soporte para múltiples penkas (chats separados)
- ✅ Indicador de estado de conexión
- ✅ Historial de mensajes persistente
- ✅ Interfaz flotante y responsive
- ✅ TypeScript support

## Licencia

MIT

