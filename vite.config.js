import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // relative paths: runs at localhost:5173 locally and at syomushkin.com/wolfgang/ when deployed
  base: './',
})
