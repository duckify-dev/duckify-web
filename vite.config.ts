import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, runnerImport, type Plugin } from 'vite'

const EMPTY = '<div id="root"></div>'

/** Writes the content of the React pages into their HTML, so it is there before any script runs. */
const prerendered: Plugin = {
  name: 'prerendered',
  apply: 'build',
  async transformIndexHtml(html, { path }) {
    if (!html.includes(EMPTY)) return
    const { module } = await runnerImport<typeof import('./src/prerender')>('./src/prerender.tsx', { configFile: false, plugins: [react()] })
    const content = module.prerender(path)
    if (!content) throw new Error(`src/prerender.tsx has no content for ${path}`)
    return html.replace(EMPTY, () => `<div id="root">${content}</div>`)
  },
}

// Relative paths, so the build works on a domain and in a subfolder (GitHub Pages).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), prerendered],
  build: { rollupOptions: { input: ['index.html', 'download.html', 'thanks.html', 'privacy.html', 'terms.html'] } },
})
