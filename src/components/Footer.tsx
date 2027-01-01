import { LEGAL, REPO } from '../links'

export function Footer({ className = '' }: { className?: string }) {
  return (
    <footer className={`text-[15px] text-[#c9d3e8] ${className}`}>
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
  )
}
