import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['@react-three/drei'],
    include: [
      'stats.js',
      'use-sync-external-store/shim/with-selector',
    ],
  },
  resolve: {
    dedupe: ['three', 'zustand'],
  },
})
