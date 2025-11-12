import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'PenkaChatVue3',
      fileName: (format) => `penka-chat-vue3.${format}.js`,
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      // Externalizar dependencias que no deben ser empaquetadas
      external: ['vue', 'socket.io-client'],
      output: {
        globals: {
          vue: 'Vue',
          'socket.io-client': 'io'
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css' || assetInfo.name?.endsWith('.css')) {
            return 'style.css'
          }
          return assetInfo.name || 'asset'
        }
      }
    },
    outDir: 'dist',
    cssCodeSplit: false // Incluir CSS en un solo archivo
  }
})
