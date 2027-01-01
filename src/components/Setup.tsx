import type { ReactNode } from 'react'
import { Band } from './ui'

const STEPS: { title: string; text: ReactNode }[] = [
  {
    title: 'Open the dashboard',
    text: (
      <>
        Go to the{' '}
        <a className="underline underline-offset-3" href="https://developer.spotify.com/dashboard">
          Spotify developer dashboard
        </a>{' '}
        and log in with the Premium account you use in Duckify.
      </>
    ),
  },
  {
    title: 'Create an app',
    text: (
      <>
        Any name and description will do. Under Redirect URIs, enter exactly this address:
        <code className="bg-navy mt-3 block w-fit max-w-full rounded-[10px] px-3.5 py-2 font-mono text-[15px] wrap-anywhere text-white select-all">
          http://127.0.0.1:8898/login
        </code>
      </>
    ),
  },
  { title: 'Save it', text: 'Accept the terms and click Save. If Spotify asks which API you will use, choose Web API.' },
  {
    title: 'Paste the Client ID',
    text: "Copy it into Duckify, click Connect and allow access in your browser. You don't need the Client secret.",
  },
]

export function Setup() {
  return (
    <Band
      id="key"
      className="bg-deep pt-[clamp(56px,9vh,110px)] pb-[clamp(56px,9vh,110px)]"
      title="Your own Spotify key, in four steps."
      intro="Duckify needs it to show your library and search. It is free, and Duckify shows you the same steps after you log in."
    >
      <ol className="mt-11 grid gap-x-14 gap-y-8.5 min-[821px]:grid-cols-2">
        {STEPS.map(({ title, text }, i) => (
          <li key={title} className="grid grid-cols-[52px_minmax(0,1fr)]">
            <span aria-hidden className="text-butter text-[44px] leading-none font-[650] tracking-[-0.03em]">
              {i + 1}
            </span>
            <div>
              <h3>{title}</h3>
              <div className="mt-1.5 text-[#dbe6f6]">{text}</div>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-10 max-w-[640px] text-[#dbe6f6]">
        You can change the key later in Settings, under Account. Spotify Soloist uses a different key, which doesn't replace
        this one.
      </p>
    </Band>
  )
}
