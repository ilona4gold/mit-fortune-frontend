import { defineConfig } from 'vite'
import path from 'node:path'

export default defineConfig({
  server: { port: 5173, host: true },
  build: { outDir: 'dist' },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  }
})