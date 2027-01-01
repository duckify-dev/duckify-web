import { RELEASES } from './links'
import type { Release } from './useRelease'

export type System = 'macOS' | 'Windows' | 'Linux'
export type Download = { id: string; system: System; processor: string; note: string; alpha?: boolean; kind: string; href?: string }

/** Every file of a release, in the order of the table. The id is what thanks.html gets in its address. */
export function downloads({ mac, windows, windowsZip, windowsArm, linux }: Release): (Download & { href: string })[] {
  const x64 = { processor: 'x64 (amd64)', note: 'Intel and AMD, most PCs' }
  const arm = { processor: 'ARM64', note: 'ARM processors' }
  const all: Download[] = [
    { id: 'mac', system: 'macOS', processor: 'Apple silicon', note: 'M1 and newer', kind: '.dmg', href: mac },
    { id: 'windows', system: 'Windows', ...x64, kind: '.exe', href: windows },
    { id: 'windows-zip', system: 'Windows', ...x64, kind: '.zip', href: windowsZip },
    { id: 'windows-arm', system: 'Windows', ...arm, note: 'Windows 11 on ARM', alpha: true, kind: '.exe', href: windowsArm },
    { id: 'linux-deb', system: 'Linux', ...x64, alpha: true, kind: '.deb', href: linux?.deb },
    { id: 'linux-appimage', system: 'Linux', ...x64, alpha: true, kind: 'AppImage', href: linux?.appImage },
    { id: 'linux-arm-deb', system: 'Linux', ...arm, alpha: true, kind: '.deb', href: linux?.armDeb },
    { id: 'linux-arm-appimage', system: 'Linux', ...arm, alpha: true, kind: 'AppImage', href: linux?.armAppImage },
  ]
  return all.filter((file): file is Download & { href: string } => !!file.href)
}

const KEY = 'download'

/** Opens the thanks page, which then starts the download: a page that is being left can lose it. */
export function leaveFor({ id, href }: { id: string; href: string }, e: React.MouseEvent) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  try {
    sessionStorage.setItem(KEY, href)
  } catch {
    return // The link itself is the file.
  }
  e.preventDefault()
  location.assign(`./thanks.html?file=${id}`)
}

/** The file to start now. Only once, so that a reload doesn't download it again. */
export function takeWaiting() {
  try {
    const href = sessionStorage.getItem(KEY)
    sessionStorage.removeItem(KEY)
    return href?.startsWith(`${RELEASES}/download/`) ? href : undefined
  } catch {
    return
  }
}
