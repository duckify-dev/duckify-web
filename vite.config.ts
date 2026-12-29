import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative paths, so the build works on a domain and in a subfolder (GitHub Pages).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: { rollupOptions: { input: ['index.html', 'download.html', 'privacy.html', 'terms.html'] } },
})
