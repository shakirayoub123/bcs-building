import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// In development the React app runs on :5173 and forwards API/upload requests to the Node server on :5000.
const API = process.env.API_URL || 'http://localhost:5000'
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': API, '/uploads': API } },
  preview: { proxy: { '/api': API, '/uploads': API } },
})
