import { StrictMode, type ReactNode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

/** A built page already has its content in the HTML (see prerender.tsx). With `npm run dev` it starts empty. */
export function show(page: ReactNode) {
  const root = document.getElementById('root')!
  const content = <StrictMode>{page}</StrictMode>
  if (root.firstElementChild) hydrateRoot(root, content)
  else createRoot(root).render(content)
}
