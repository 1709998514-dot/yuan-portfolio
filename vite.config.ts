import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative base keeps every asset working at the site root, under a
  // GitHub Pages subpath, or when the built folder is served from any directory.
  base: './',
  plugins: [react(), tailwindcss()],
})
