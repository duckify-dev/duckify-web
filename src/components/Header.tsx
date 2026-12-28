import { Button, Wrap } from './ui'

const LINK = 'hidden min-h-11 items-center px-2.5 font-medium hover:underline sm:inline-flex'

export function Header() {
  return (
    <header className="bg-plate sticky top-0 z-10">
      <Wrap className="flex h-17 items-center gap-2">
        <a href="#top" className="font-display mr-auto inline-flex min-h-11 items-center gap-2.5 text-[23px] font-bold">
          <img src="./assets/icon.svg" alt="" width="36" height="36" />
          Duckify
        </a>
        <nav className="contents">
          <a className={LINK} href="#why">
            Why Duckify
          </a>
          <a className={LINK} href="#features">
            Features
          </a>
          <a className={LINK} href="#players">
            Players
          </a>
          <Button small href="#download">
            Download
          </Button>
        </nav>
      </Wrap>
    </header>
  )
}
