import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// this proxy means I can call "/api/..." from my React app
// and it will forward the request to my backend on port 5000
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:5000',
      '/uploads': 'http://localhost:5000'
    }
  }
})
