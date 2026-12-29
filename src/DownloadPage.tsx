import { Files } from './components/Files'
import { FirstOpen } from './components/FirstOpen'
import { Setup } from './components/Setup'
import { needsKey, useRelease } from './useRelease'

export function DownloadPage() {
  const release = useRelease()
  return (
    <main>
      <Files release={release} />
      {needsKey(release) && <Setup />}
      <FirstOpen />
    </main>
  )
}
