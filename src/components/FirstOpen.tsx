import type { ReactNode } from 'react'
import { LEGAL, REPO } from '../links'
import { Band } from './ui'

const HELP: { title: string; text: ReactNode }[] = [
  {
    title: 'On a Mac',
    text: "macOS warns you, because Duckify isn't registered with Apple. Try to open it once, then go to System Settings, Privacy & Security, and choose Open Anyway.",
  },
  {
    title: 'On Windows',
    text: "The installer isn't signed, so SmartScreen may stop it. Choose More info, then Run anyway.",
  },
  {
    title: 'On Linux',
    text: (
      <>
        Install the .deb with <code className="font-mono text-[15px] text-white select-all">sudo apt install ./Duckify-*.deb</code>, on
        Ubuntu 22.04, Debian 12, Mint 21 or newer. Or allow the AppImage to run as a program, then open it.
      </>
    ),
  },
]

export function FirstOpen() {
  return (
    <Band className="bg-navy min-h-[60vh] pt-[clamp(56px,9vh,110px)] pb-7" title="The first time you open it.">
      <div className="mt-9 grid gap-x-12 gap-y-8.5 min-[821px]:grid-cols-3">
        {HELP.map(({ title, text }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p className="mt-2.5 text-[#c9d3e8]">{text}</p>
          </div>
        ))}
      </div>
      <footer className="mt-[clamp(48px,8vh,90px)] text-[15px] text-[#c9d3e8]">
        <p className="max-w-[70ch]">
          Duckify is an independent project. It is not affiliated with, endorsed by or sponsored by Spotify. Spotify is a
          trademark of Spotify AB. The songs, artists and covers in the pictures are made up.
        </p>
        <nav className="mt-2 flex flex-wrap gap-x-5.5">
          {[...LEGAL, { name: 'Report an issue', href: `${REPO}/issues` }].map(({ name, href }) => (
            <a key={name} href={href} className="inline-flex min-h-11 items-center underline underline-offset-3">
              {name}
            </a>
          ))}
        </nav>
      </footer>
    </Band>
  )
}
