import { useEffect, useState, type ReactNode } from 'react'
import { RELEASES } from '../links'
import { needsKey, type Release } from '../useRelease'
import { Header } from './Header'
import { DuckAtSea } from './Sea'

const LINK = 'underline underline-offset-3'

function File({ name, about, yours, href, kind }: { name: string; about: ReactNode; yours?: boolean; href?: string; kind: string }) {
  return (
    <li
      className={`flex flex-col items-start p-7.5 not-first:border-navy/11 max-[820px]:p-6 max-[820px]:not-first:border-t min-[821px]:not-first:border-l ${yours ? 'bg-butter' : ''}`}
    >
      <h3>{name}</h3>
      <p className={`mt-1.5 mb-6 ${yours ? '' : 'text-[#46516f]'}`}>{about}</p>
      {href && (
        <a href={href} className="bg-navy mt-auto inline-flex min-h-12.5 items-center rounded-full px-6.5 text-[17px] font-semibold text-white">
          Download {kind}
        </a>
      )}
    </li>
  )
}

export function Files({ release }: { release: Release }) {
  // Known only in the browser, because the HTML is the same for everyone.
  const [system, setSystem] = useState<string>()
  useEffect(() => setSystem(navigator.userAgent.match(/Macintosh|Windows/)?.[0]), [])
  return (
    <section className="bg-mint text-navy flex min-h-svh flex-col overflow-hidden">
      <Header at="download" />
      <div className="px-[clamp(20px,5vw,72px)] pt-[clamp(20px,5vh,56px)] text-center">
        <h1 className="text-[clamp(44px,7vw,104px)]">Download Duckify.</h1>
        <p className="mt-4 text-[#2f4a5c]">
          Free. You need Spotify Premium
          {needsKey(release) && (
            <>
              {' '}
              and your own{' '}
              <a className={LINK} href="#key">
                Spotify API key
              </a>
            </>
          )}
          .
        </p>
        <ul className="mx-auto mt-[clamp(26px,5vh,52px)] grid max-w-[1120px] overflow-hidden rounded-[30px] bg-white text-left min-[821px]:grid-cols-3">
          <File name="macOS" about="For Macs with Apple silicon" yours={system === 'Macintosh'} href={release.mac} kind=".dmg" />
          <File
            name="Windows x64"
            about={
              <>
                Installer, or a{' '}
                <a className={LINK} href={release.windowsZip}>
                  .zip without one
                </a>
              </>
            }
            yours={system === 'Windows'}
            href={release.windows}
            kind=".exe"
          />
          <File
            name="Windows ARM64"
            about={release.windowsArm ? 'Alpha, for Windows 11 on ARM' : 'For Windows 11 on ARM. In the works, not released yet'}
            href={release.windowsArm}
            kind=".exe"
          />
        </ul>
        <p className="mt-5 text-[15px] text-[#2f4a5c]">
          Version {release.version}. Every file is on{' '}
          <a className={LINK} href={RELEASES}>
            GitHub Releases
          </a>
          , with checksums. By installing Duckify you agree to the{' '}
          <a className={LINK} href="./terms.html">
            terms of use
          </a>
          .
        </p>
      </div>
      <DuckAtSea height={330} floor={needsKey(release) ? '#25477a' : '#1b2547'} className="mt-auto h-[clamp(230px,34vh,330px)] flex-none" />
    </section>
  )
}
