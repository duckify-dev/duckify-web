import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Files } from './components/Files'
import { FirstOpen } from './components/FirstOpen'
import { Setup } from './components/Setup'
import './index.css'
import { needsKey, useRelease } from './useRelease'

function DownloadPage() {
  const release = useRelease()
  return (
    <main>
      <Files release={release} />
      {needsKey(release) && <Setup />}
      <FirstOpen />
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DownloadPage />
  </StrictMode>,
)
