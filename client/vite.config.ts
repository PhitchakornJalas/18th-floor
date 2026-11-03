import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000', // แก้เป็น port ของ C# backend
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
