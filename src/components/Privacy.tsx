import { Section } from './ui'

const SENT = [
  { to: 'Spotify', what: 'Gets your login, searches, library changes and playback, as with any Spotify app.' },
  { to: 'LRCLIB', what: 'Gets the artist, title, album and length of a song when Duckify looks for its lyrics.' },
  { to: 'GitHub', what: 'Is asked whether there is a new version. You can turn automatic checks off.' },
]

export function Privacy() {
  return (
    <Section
      id="privacy"
      title="What leaves your computer"
      intro="Duckify has no accounts, ads or analytics of its own. Your Spotify login is kept in your system's password store."
    >
      <dl className="mt-8 grid gap-7 md:grid-cols-3">
        {SENT.map(({ to, what }) => (
          <div key={to}>
            <dt className="font-display text-[23px] font-semibold">{to}</dt>
            <dd className="text-soft mt-2">{what}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
