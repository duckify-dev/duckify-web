import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Setup } from './components/Setup'
import { Duck, Wave } from './components/Sea'
import { downloads, takeWaiting } from './downloads'
import { useRelease } from './useRelease'

const LINK = 'underline underline-offset-3 font-semibold'

const Window = ({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) => (
  <div className={`text-ink w-[min(100%,290px)] overflow-hidden rounded-[14px] bg-white shadow-[0_14px_34px_#1b254733] ${className}`}>
    <div className="flex items-center gap-1.5 px-3.5 pt-3 text-[12px] font-semibold text-[#77777d]">
      <i className="size-2.5 rounded-full bg-[#ff6961]" />
      <i className="size-2.5 rounded-full bg-[#fbcf5a]" />
      <i className="size-2.5 rounded-full bg-[#4ade80]" />
      <span className="ml-1.5">{title}</span>
    </div>
    {children}
  </div>
)
const Icon = ({ className = 'size-14' }) => <img src="./assets/icon.svg" alt="" className={className} />
const InDownloads = ({ name }: { name: string }) => (
  <Window title="Downloads">
    <div className="m-3 flex items-center gap-3 rounded-[10px] bg-[#ececff] p-2.5">
      <Icon className="size-9" />
      <span className="text-[13px] leading-snug font-semibold wrap-anywhere">{name}</span>
    </div>
  </Window>
)
const Terminal = ({ children }: { children: ReactNode }) => (
  <div className="bg-ink w-[min(100%,290px)] rounded-[14px] p-4 font-mono text-[13px] leading-relaxed text-white shadow-[0_14px_34px_#1b254733]">
    <span className="text-[#4ade80]">$ </span>
    {children}
  </div>
)
const Question = ({ text, yes, no }: { text: string; yes: string; no: string }) => (
  <Window title="">
    <p className="px-4 pt-2.5 text-[14px] leading-snug font-semibold">{text}</p>
    <div className="flex justify-end gap-2 p-3.5 text-[13px] font-semibold">
      <span className="rounded-full bg-[#ececf0] px-3.5 py-1.5">{no}</span>
      <span className="bg-indigo rounded-full px-3.5 py-1.5 text-white ring-4 ring-[#5e5ce640]">{yes}</span>
    </div>
  </Window>
)
const InApps = () => (
  <div className="flex items-end gap-3 rounded-[22px] bg-white/55 p-3.5">
    <i className="bg-navy/18 size-13 rounded-[13px]" />
    <Icon className="size-16" />
    <i className="bg-navy/18 size-13 rounded-[13px]" />
  </div>
)

type Step = { title: string; text: ReactNode; picture: ReactNode }

const open = (name: string): Step => ({
  title: 'Open it',
  text: 'You will find the file in your Downloads folder.',
  picture: <InDownloads name={name} />,
})

function steps(id: string, name: string): Step[] {
  if (id === 'mac')
    return [
      open(name),
      {
        title: 'Move it',
        text: 'Drag Duckify to the Applications folder, then open it from there.',
        picture: (
          <Window title="Duckify">
            <div className="flex items-center justify-center gap-5 p-4">
              <Icon />
              <svg
                aria-hidden
                viewBox="0 0 40 20"
                className="w-9"
                fill="none"
                stroke="#5e5ce6"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 10h34m-8-8 8 8-8 8" />
              </svg>
              <svg aria-hidden viewBox="0 0 56 48" className="w-14">
                <path d="M2 8c0-3 2-5 5-5h13l5 6h24c3 0 5 2 5 5v27c0 3-2 5-5 5H7c-3 0-5-2-5-5z" fill="#7b99cf" />
                <path d="M2 17h52v24c0 3-2 5-5 5H7c-3 0-5-2-5-5z" fill="#a9c1ea" />
              </svg>
            </div>
          </Window>
        ),
      },
      {
        title: 'Allow it, once',
        text: "macOS stops Duckify, because it isn't registered with Apple. Go to System Settings, Privacy & Security, and choose Open Anyway.",
        picture: <Question text="“Duckify” was blocked to protect your Mac." yes="Open Anyway" no="Done" />,
      },
    ]
  if (id.endsWith('deb'))
    return [
      {
        title: 'Open a terminal',
        text: 'Go to the folder with the file, which is usually Downloads.',
        picture: <Terminal>cd ~/Downloads</Terminal>,
      },
      {
        title: 'Install it',
        text: 'For Ubuntu 22.04, Debian 12, Mint 21 and newer. Duckify tells you about a new version, which installs the same way.',
        picture: <Terminal>sudo apt install ./{name}</Terminal>,
      },
      {
        title: 'Start it',
        text: 'Duckify is among your apps. If the system asks for a keyring password, choose one. That is where your login is kept.',
        picture: <InApps />,
      },
    ]
  if (id.endsWith('appimage'))
    return [
      open(name),
      { title: 'Allow it', text: 'In the file’s properties, allow it to run as a program.', picture: <Terminal>chmod +x {name}</Terminal> },
      { title: 'Start it', text: 'Open the file. It updates itself from then on.', picture: <InApps /> },
    ]
  return []
}

const COLORS = ['bg-indigo text-white', 'bg-butter text-navy', 'bg-mint text-navy']
const BELOW = ['bg-[#8d8bf2]', 'bg-[#fbcf5a]', 'bg-[#7fdcc4]']

export function ThanksPage() {
  const files = downloads(useRelease())
  // Not known in the built HTML, which is the same for every file.
  const [asked, setAsked] = useState<{ id: string | null; waiting?: string }>()
  useLayoutEffect(() => setAsked(before => before ?? { id: new URLSearchParams(location.search).get('file'), waiting: takeWaiting() }), [])
  const waiting = asked?.waiting
  useEffect(() => {
    if (!waiting) return
    // After the page has loaded, because a new address would stop that.
    let timer = 0
    const start = () => (timer = window.setTimeout(() => location.assign(waiting), 300))
    if (document.readyState === 'complete') start()
    else addEventListener('load', start)
    return () => {
      removeEventListener('load', start)
      clearTimeout(timer)
    }
  }, [waiting])
  const file = files.find(file => file.id === asked?.id)
  const href = waiting ?? file?.href
  const name = href?.split('/').pop()
  const list = file && name ? steps(file.id, name) : []
  return (
    <main>
      <section className={`bg-paper text-ink flex flex-col overflow-hidden pb-[clamp(56px,9vh,110px)] ${list.length ? '' : 'min-h-svh'}`}>
        <Header at="download" />
        <div className={`px-[clamp(20px,5vw,72px)] text-center ${list.length ? 'pt-[clamp(8px,2vh,24px)]' : 'my-auto'}`}>
          <svg aria-hidden viewBox="0 0 300 190" className="mx-auto w-[clamp(150px,15vw,210px)]">
            <clipPath id="pond">
              <circle cx="150" cy="95" r="92" />
            </clipPath>
            <g clipPath="url(#pond)">
              <rect width="300" height="190" fill="#a7f3e0" />
              <g transform="translate(66 42) scale(0.62)">
                <Duck x={128} y={142} />
              </g>
              <Wave y={142} height={6} bottom={200} className="animate-drift" fill="#4a90c2" />
            </g>
          </svg>
          <h1 className="mt-5 text-[clamp(42px,6vw,88px)]">
            Thanks for downloading.
            {list.length > 0 && (
              <>
                <br />
                Almost there.
              </>
            )}
          </h1>
          <p className="mx-auto mt-5 max-w-[34em] text-[#5b5b61]">
            {href && (
              <>
                {name} is on its way. If nothing happened,{' '}
                <a className={`${LINK} text-indigo`} href={href}>
                  download it again
                </a>
                .{' '}
              </>
            )}
            Not the right one? See{' '}
            <a className={`${LINK} text-indigo`} href="./download.html#all">
              all downloads
            </a>
            .
          </p>
        </div>
        {list.length > 0 && (
          <ol className="mx-auto mt-[clamp(32px,6vh,64px)] grid w-full max-w-[1264px] gap-5 px-[clamp(20px,5vw,72px)] min-[921px]:auto-cols-fr min-[921px]:grid-flow-col">
            {list.map(({ title, text, picture }, i) => (
              <li key={title} className={`flex flex-col overflow-hidden rounded-[30px] ${COLORS[i]}`}>
                <div className="flex-1 p-7.5">
                  <h2 className="text-[34px]">
                    {i + 1}. {title}
                  </h2>
                  <p className="mt-3">{text}</p>
                </div>
                <div className={`grid h-45 place-items-center px-6 ${BELOW[i]}`}>{picture}</div>
              </li>
            ))}
          </ol>
        )}
      </section>
      {list.length > 0 && <Setup />}
      <section className="bg-navy px-[clamp(20px,5vw,72px)] pt-12 pb-7">
        <Footer className="mx-auto max-w-[1120px]" />
      </section>
    </main>
  )
}
