import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/invitiacioneses_foto/',
  build: {
    outDir: 'dist',
  }
})