import { StrictMode, type ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { DownloadPage } from './DownloadPage'
import { ThanksPage } from './ThanksPage'

const PAGES: Record<string, ReactNode> = { '/index.html': <App />, '/download.html': <DownloadPage />, '/thanks.html': <ThanksPage /> }

/** The content of a page as HTML, for search engines and browsers that don't run its script. */
export function prerender(path: string) {
  if (!PAGES[path]) return
  // React puts preloads in front. The pictures are in the HTML itself, so the browser finds them without those.
  return renderToString(<StrictMode>{PAGES[path]}</StrictMode>).replace(/^(<link rel="preload"[^>]*>)+/, '')
}
