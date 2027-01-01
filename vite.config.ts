import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { getOrigin } from './scripts/origin.ts'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __BUILD_YEAR__: new Date().getFullYear(),
    __ORIGIN__: JSON.stringify(getOrigin()),
  },
})
