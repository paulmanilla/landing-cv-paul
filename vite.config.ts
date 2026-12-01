import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 100% local. base './' para que el build funcione servido desde cualquier host/ruta.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { host: '127.0.0.1', port: 4400 },
  preview: { host: '127.0.0.1', port: 4400 },
})
