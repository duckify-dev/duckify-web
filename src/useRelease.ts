import { useEffect, useState } from 'react'
import { RELEASES } from './links'

export type Release = {
  version: string
  mac: string
  windows: string
  windowsZip: string
  /** Missing until a release has a Windows ARM64 installer. */
  windowsArm?: string
  /** Missing until a release has both Linux packages for x64. */
  linux?: { deb: string; appImage: string; armDeb?: string; armAppImage?: string }
}

/** From 0.12.0 on, everyone needs their own Spotify API key. */
export function needsKey({ version }: Release) {
  const [major = 0, minor = 0] = version.split('.').map(Number)
  return major > 0 || minor >= 12
}

const file = (tag: string, name: string) => `${RELEASES}/download/${tag}/Duckify-${tag}-${name}`

/** Shown at once, and kept when GitHub does not answer. */
const KNOWN: Release = {
  version: '0.15.0',
  mac: file('v0.15.0', 'macos.dmg'),
  windows: file('v0.15.0', 'windows-x64-setup.exe'),
  windowsZip: file('v0.15.0', 'windows-x64.zip'),
  windowsArm: file('v0.15.0', 'windows-arm64-setup.exe'),
  linux: {
    deb: file('v0.15.0', 'linux-x64.deb'),
    appImage: file('v0.15.0', 'linux-x64.AppImage'),
    armDeb: file('v0.15.0', 'linux-arm64.deb'),
    armAppImage: file('v0.15.0', 'linux-arm64.AppImage'),
  },
}

type Answer = { tag_name: string; assets: { name: string; browser_download_url: string }[] }

function read({ tag_name, assets }: Answer): Release | undefined {
  const find = (end: string) => assets.find(a => a.name.endsWith(end))?.browser_download_url
  const mac = find('-macos.dmg')
  const windows = find('-windows-x64-setup.exe')
  const windowsZip = find('-windows-x64.zip')
  if (!mac || !windows || !windowsZip) return
  const windowsArm = find('-windows-arm64-setup.exe')
  const deb = find('-linux-x64.deb')
  const appImage = find('-linux-x64.AppImage')
  const linux = deb && appImage ? { deb, appImage, armDeb: find('-linux-arm64.deb'), armAppImage: find('-linux-arm64.AppImage') } : undefined
  return { version: tag_name.replace(/^v/, ''), mac, windows, windowsZip, windowsArm, linux }
}

/** The newest release on GitHub. */
export function useRelease() {
  const [release, setRelease] = useState(KNOWN)
  useEffect(() => {
    const stop = new AbortController()
    fetch('https://api.github.com/repos/duckify-dev/duckify/releases/latest', { signal: stop.signal })
      .then(answer => (answer.ok ? answer.json() : Promise.reject(answer.status)))
      .then((answer: Answer) => setRelease(known => read(answer) ?? known))
      .catch(() => {})
    return () => stop.abort()
  }, [])
  return release
}
