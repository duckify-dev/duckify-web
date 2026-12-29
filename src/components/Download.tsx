import type { ReactNode } from 'react'
import { RELEASES } from '../links'
import { needsKey, type Release } from '../useRelease'
import { Button, Section } from './ui'

const isMac = /Macintosh/.test(navigator.userAgent)
const isWindows = /Windows/.test(navigator.userAgent)

function Row({ name, about, yours, children }: { name: ReactNode; about: ReactNode; yours?: boolean; children?: ReactNode }) {
  return (
    <li
      className={`border-line flex min-h-24 flex-col justify-between gap-4 px-[clamp(20px,3vw,34px)] py-5.5 not-first:border-t sm:flex-row sm:items-center ${yours ? 'bg-[#36322d]' : ''}`}
    >
      <div>
        <h3>{name}</h3>
        <p className="text-soft mt-1.5">{about}</p>
      </div>
      {children}
    </li>
  )
}

export function Download({ release }: { release: Release }) {
  return (
    <Section
      id="download"
      title="Download Duckify"
      intro={
        <>
          Version {release.version}. Every file is on{' '}
          <a className="underline underline-offset-3" href={RELEASES}>
            GitHub Releases
          </a>
          , with checksums.
        </>
      }
    >
      {needsKey(release) && (
        <div className="mt-6 border-l-4 border-orange pl-4.5">
          <h3>You will need your own Spotify API key</h3>
          <p className="text-soft mt-1.5">
            You create it for free on Spotify's developer site, with your own Premium account.{' '}
            <a className="underline underline-offset-3" href="#key">
              See the four steps
            </a>
            .
          </p>
        </div>
      )}
      <ul className="bg-raised mt-8 overflow-hidden rounded-3xl">
        <Row name="macOS" about="Apple silicon and Intel, one download" yours={isMac}>
          <Button href={release.mac}>Download .dmg</Button>
        </Row>
        <Row
          name="Windows x64"
          about={
            <>
              Installer, or a{' '}
              <a className="underline underline-offset-3" href={release.windowsZip}>
                .zip without one
              </a>
            </>
          }
          yours={isWindows}
        >
          <Button href={release.windows}>Download .exe</Button>
        </Row>
        <Row
          name={
            <>
              Windows ARM64{' '}
              <span className="bg-orange text-plate ml-1.5 inline-block rounded-xl px-2.5 py-1 align-[3px] font-sans text-sm leading-tight">
                Alpha
              </span>
            </>
          }
          about={
            release.windowsArm
              ? 'For Windows 11. Not tried on a real ARM computer yet'
              : 'For Windows 11. In the works, not released yet'
          }
        >
          {release.windowsArm && <Button href={release.windowsArm}>Download .exe</Button>}
        </Row>
      </ul>
      <p className="text-soft mt-4">
        By installing Duckify you agree to the{' '}
        <a className="underline underline-offset-3" href="./terms.html">
          terms of use
        </a>
        . The{' '}
        <a className="underline underline-offset-3" href="./privacy.html">
          privacy policy
        </a>{' '}
        says what happens with your data.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <h3>First open on a Mac</h3>
          <p className="text-soft mt-2">
            macOS warns you, because Duckify isn't registered with Apple. Try to open it once, then go to System
            Settings, Privacy &amp; Security, and choose Open Anyway.
          </p>
        </div>
        <div>
          <h3>First open on Windows</h3>
          <p className="text-soft mt-2">
            The installer isn't signed, so SmartScreen may stop it. Choose More info, then Run anyway.
          </p>
        </div>
      </div>
    </Section>
  )
}
