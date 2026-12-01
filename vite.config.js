import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [
    tailwindcss(),
    react(),
  ],
  // Increase chunk size warning limit for large image imports
  build: {
    chunkSizeWarningLimit: 2000,
  },
})
