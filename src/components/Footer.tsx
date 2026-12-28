import { RELEASES, REPO } from '../links'
import { Wrap } from './ui'

const LINKS = [
  { name: 'Privacy policy', href: './privacy.html' },
  { name: 'Terms of use', href: './terms.html' },
  { name: 'Source', href: REPO },
  { name: 'Report an issue', href: `${REPO}/issues` },
  { name: 'All versions', href: RELEASES },
]

export function Footer() {
  return (
    <footer className="border-line text-soft border-t py-8 text-[15px]">
      <Wrap className="space-y-2.5">
        <p>
          Duckify is an independent project. It is not affiliated with, endorsed by or sponsored by Spotify. Spotify is a
          trademark of Spotify AB.
        </p>
        <p>The songs, artists and covers in the pictures are made up.</p>
        <nav className="flex flex-wrap gap-x-5">
          {LINKS.map(({ name, href }) => (
            <a key={name} href={href} className="inline-flex min-h-11 items-center underline underline-offset-3">
              {name}
            </a>
          ))}
        </nav>
      </Wrap>
    </footer>
  )
}
