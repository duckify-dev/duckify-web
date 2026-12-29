import { Section } from './ui'

const PLAYERS = [
  {
    name: 'Built-in player',
    about: 'The quicker start, with nothing else to install.',
    facts: [
      'Up to 320 kbps',
      'Equalizer and crossfade',
      "Unofficial, and on some accounts Spotify doesn't let it play songs",
    ],
  },
  {
    name: 'Spotify Soloist',
    about: "Spotify's own player, run by Duckify in the background.",
    facts: [
      'Lossless, if your account has it',
      'Needs a short setup with its own API key',
      'No crossfade. The equalizer works on macOS 14.2 or later',
      'For Apple silicon Macs and Windows PCs',
    ],
  },
]

export function Players() {
  return (
    <Section
      id="players"
      title="Two ways to play"
      intro="Duckify asks which player you want the first time you open it. You can switch later in Settings. Both need Spotify Premium."
    >
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {PLAYERS.map(({ name, about, facts }) => (
          <article key={name} className="bg-raised rounded-3xl p-[clamp(22px,3vw,34px)]">
            <h3>{name}</h3>
            <p className="text-soft mt-2 mb-4">{about}</p>
            <ul className="list-disc space-y-2 pl-5">
              {facts.map(fact => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
