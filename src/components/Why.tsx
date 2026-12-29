import { Section } from './ui'

const REASONS = [
  {
    title: 'Written in Rust',
    text: 'Duckify is one native program that draws its own window with your graphics chip. There is no web browser inside, so none has to stay in memory while you listen.',
  },
  {
    title: 'It tidies up when you close the window',
    text: 'The music keeps playing. A few seconds later Duckify gives back the memory it used for covers, lists and search, and keeps only the page you were on.',
  },
  {
    title: 'Made to play next to a game',
    text: 'Start a playlist, close the window and open your game. Media keys still change the song, so you can leave Duckify alone until you are done.',
  },
]

/** Lowest and highest reading in MB, December 28, 2026. */
const MEMORY = [
  { state: 'In the background, window closed', duckify: [124, 157], spotify: [845, 894] },
  { state: 'With a window open', duckify: [252, 256], spotify: [909, 923] },
]
const LONGEST = 923

function Bar({ name, range: [low, high], color }: { name: string; range: number[]; color: string }) {
  return (
    <div className="mt-3.5">
      <dt className="flex flex-wrap justify-between gap-x-4">
        <span>{name}</span>
        <span className="font-display text-xl font-semibold">
          {low} to {high} MB
        </span>
      </dt>
      <dd aria-hidden className="mt-1.5 flex h-4">
        <i className={color} style={{ width: `${(low / LONGEST) * 100}%` }} />
        <i className={`${color} rounded-r opacity-55`} style={{ width: `${((high - low) / LONGEST) * 100}%` }} />
      </dd>
    </div>
  )
}

export function Why() {
  return (
    <Section
      id="why"
      title="Leave the memory to your game"
      intro="Music in the background should not need hundreds of megabytes. That is why Duckify exists."
    >
      <figure className="bg-raised mt-8 rounded-3xl p-[clamp(22px,3vw,34px)]">
        <figcaption>
          <h3>Memory while music plays</h3>
        </figcaption>
        <div className="mt-5 grid gap-x-14 gap-y-9 md:grid-cols-2">
          {MEMORY.map(({ state, duckify, spotify }) => (
            <div key={state}>
              <p className="text-soft">{state}</p>
              <dl>
                <Bar name="Duckify with Soloist" range={duckify} color="bg-lavender" />
                <Bar name="Spotify app" range={spotify} color="bg-[#8f877c]" />
              </dl>
            </div>
          ))}
        </div>
        <p className="mt-8">
          With a window open, Duckify used 9% of one processor core and the Spotify app 22%. In the background both are
          light: 6 to 8% for Duckify and 2 to 6% for the Spotify app.
        </p>
        <p className="text-soft mt-3 text-[15px]">
          Measured on December 28, 2026 on one MacBook Air (M2, 8 GB, macOS 27.2.1), with Duckify 0.11.1 and Spotify
          1.3.14, counting all of each app's own processes. Duckify's open window was also scrolled a
          little, and the Mac was busier during the Spotify readings, so the processor numbers are approximate. Windows is not measured yet.
        </p>
      </figure>
      <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
        {REASONS.map(({ title, text }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p className="text-soft mt-2.5">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
