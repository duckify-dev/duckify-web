import { useEffect, useState } from 'react'
import type { System } from './downloads'

type Known = { system?: System | 'phone'; arm: boolean }

function look(): Known {
  const agent = navigator.userAgent
  const arm = /aarch64|arm64/i.test(agent)
  if (/Android|iPhone|iPad|Mobile/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1)) return { system: 'phone', arm }
  if (/Macintosh/.test(agent)) return { system: 'macOS', arm: true }
  if (/Windows/.test(agent)) return { system: 'Windows', arm }
  if (/X11(?!; CrOS)/.test(agent)) return { system: 'Linux', arm }
  return { arm }
}

/** What the visitor has. Empty in the built HTML, which is the same for everyone. Not every browser tells an ARM processor. */
export function useSystem() {
  const [known, setKnown] = useState<Known>({ arm: false })
  useEffect(() => {
    setKnown(look())
    const { userAgentData } = navigator as { userAgentData?: { getHighEntropyValues(names: string[]): Promise<{ architecture?: string }> } }
    userAgentData
      ?.getHighEntropyValues(['architecture'])
      .then(({ architecture }) => architecture === 'arm' && setKnown(before => ({ ...before, arm: true })))
      .catch(() => {})
  }, [])
  return known
}
