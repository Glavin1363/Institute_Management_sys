import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Institute_Management_sys/',
  plugins: [react()],
})