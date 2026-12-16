import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Vercel builds this workspace from the repository root.
  build: { outDir: '../dist', emptyOutDir: true },
})
