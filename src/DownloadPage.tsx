import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { DuckAtSea } from './components/Sea'
import { downloads, leaveFor } from './downloads'
import { KEY_GUIDE, RELEASES } from './links'
import { useRelease } from './useRelease'
import { useSystem } from './useSystem'

const LINK = 'underline underline-offset-3'
const BIG = 'inline-flex min-h-16 items-center gap-3 rounded-full px-8.5 text-[20px] font-semibold whitespace-nowrap'

function Arrow({ tray }: { tray?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-5.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={tray ? 'M12 3v12m-5-5 5 5 5-5M4 20h16' : 'M12 4v16m-6-6 6 6 6-6'} />
    </svg>
  )
}

export function DownloadPage() {
  const release = useRelease()
  const files = downloads(release)
  const { system, arm } = useSystem()
  const mine = files.filter(
    file => file.system === system && (system === 'macOS' || file.processor.startsWith('ARM') === arm) && file.kind !== '.zip',
  )
  const [first, second] = mine
  return (
    <main>
      <section className="bg-mint text-navy flex min-h-svh flex-col overflow-hidden">
        <Header at="download" />
        <div className="px-[clamp(20px,5vw,72px)] pt-[clamp(28px,8vh,92px)] text-center">
          <h1 className="text-[clamp(44px,7vw,104px)]">{system === 'phone' ? 'Duckify lives on your computer.' : 'Download Duckify.'}</h1>
          <p className="mt-4 text-[clamp(17px,1.4vw,21px)] text-[#2f4a5c]">
            {system === 'phone' ? (
              'Open duckify.dev on a Mac, Windows or Linux computer to get it.'
            ) : (
              <>
                Free. You need Spotify Premium and your own{' '}
                <a className={LINK} href={KEY_GUIDE}>
                  Spotify API key
                </a>
                .
              </>
            )}
          </p>
          <div className="mt-[clamp(26px,4.6vh,46px)] flex flex-wrap justify-center gap-3">
            {first && (
              <a href={first.href} onClick={e => leaveFor(first, e)} className={`${BIG} bg-navy text-white`}>
                <Arrow tray />
                {second ? `Download ${first.kind}` : `Download for ${first.system}`}
              </a>
            )}
            {second && (
              <a href={second.href} onClick={e => leaveFor(second, e)} className={`${BIG} bg-white`}>
                {second.kind}
              </a>
            )}
            {!first && (
              <a href="#all" className={`${BIG} bg-navy text-white`}>
                See all downloads
                <Arrow />
              </a>
            )}
          </div>
          {first && (
            <>
              <p className="mt-4 text-[#2f4a5c]">
                {first.system === 'macOS' ? 'For Macs with Apple silicon' : `For ${first.system} ${first.processor}`}. Version{' '}
                {release.version}
                {first.alpha && ', alpha'}.
                {second && (
                  <>
                    <br />
                    .deb for Ubuntu, Debian and Mint, AppImage for the rest.
                  </>
                )}
              </p>
              <a href="#all" className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-[17px] font-semibold">
                Other downloads
                <Arrow />
              </a>
            </>
          )}
        </div>
        <DuckAtSea height={330} floor="#1b2547" className="mt-auto h-[clamp(230px,34vh,330px)] flex-none" />
      </section>
      <section id="all" className="bg-navy px-[clamp(20px,5vw,72px)] pt-[clamp(40px,7vh,84px)] pb-7 text-white">
        <div className="mx-auto max-w-[1120px]">
          <h2 className="text-[clamp(34px,4.6vw,64px)]">All downloads.</h2>
          <p className="mt-4 text-[#c9d3e8]">
            Version {release.version}. Older versions and checksums are on{' '}
            <a className={LINK} href={RELEASES}>
              GitHub Releases
            </a>
            .
          </p>
          <Table files={files} />
          <p className="mt-8 text-[15px] text-[#c9d3e8]">
            By installing Duckify you agree to the{' '}
            <a className={LINK} href="./terms.html">
              terms of use
            </a>
            .
          </p>
          <Footer className="mt-[clamp(40px,7vh,80px)]" />
        </div>
      </section>
    </main>
  )
}

function Table({ files }: { files: ReturnType<typeof downloads> }) {
  const systems = [...new Set(files.map(file => file.system))]
  return (
    <table className="mt-9 block w-full text-left">
      <thead className="sr-only">
        <tr>
          <th>System</th>
          <th>Processor</th>
          <th>Files</th>
        </tr>
      </thead>
      {systems.map(system => {
        const here = files.filter(file => file.system === system)
        const processors = [...new Set(here.map(file => file.processor))]
        return (
          <tbody key={system} className="mb-3 grid gap-y-1 rounded-[26px] bg-white/6 p-3 min-[821px]:grid-cols-[230px_1fr]">
            <tr className="contents">
              <th scope="rowgroup" className="font-display px-4 pt-3.5 pb-2 text-[28px] leading-tight font-[650] tracking-[-0.03em]">
                {system}
              </th>
            </tr>
            {processors.map(processor => {
              const builds = here.filter(file => file.processor === processor)
              return (
                <tr
                  key={processor}
                  className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-[16px] px-4 py-3 transition-colors hover:bg-white/8 min-[821px]:col-start-2"
                >
                  <td>
                    <strong className="flex items-center gap-2.5 text-[19px] font-semibold">
                      {processor}
                      {builds[0].alpha && (
                        <span className="bg-butter text-navy rounded-full px-2.5 py-0.5 text-[13px] leading-snug">alpha</span>
                      )}
                    </strong>
                    <span className="text-[15px] text-[#c9d3e8]">{builds[0].note}</span>
                  </td>
                  <td className="flex gap-2">
                    {builds.map(({ id, kind, href }) => (
                      <a
                        key={id}
                        href={href}
                        onClick={e => leaveFor({ id, href }, e)}
                        aria-label={`Download the ${kind} for ${system}, ${processor}`}
                        className="hover:bg-butter hover:text-navy inline-flex min-h-11 items-center gap-2 rounded-full bg-white/14 px-4.5 text-[16px] font-semibold whitespace-nowrap transition-colors"
                      >
                        {kind}
                        <Arrow tray />
                      </a>
                    ))}
                  </td>
                </tr>
              )
            })}
          </tbody>
        )
      })}
    </table>
  )
}
