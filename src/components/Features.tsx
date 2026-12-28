import type { ReactNode } from 'react'
import { AppWindow, Wrap } from './ui'

type Feature = {
  color: string
  title: string
  text: ReactNode
  image: { src: string; alt: string; width: number; height: number; className?: string }
}

const FULL = { width: 1280, height: 820 }

const FEATURES: Feature[] = [
  {
    color: 'bg-lavender',
    title: 'Lyrics that fill the window',
    text: (
      <>
        <p>
          The line being sung stays bright while the rest waits its turn. Open the lyrics over the whole window when you
          want to sing, and close them when you don't.
        </p>
        <p className="text-[15px]">Lyrics come from LRCLIB, an open database, so some songs have none.</p>
      </>
    ),
    image: { ...FULL, src: 'lyrics.webp', alt: 'Full-window lyrics with the current line highlighted' },
  },
  {
    color: 'bg-coral-light',
    title: 'Shape the sound, keep the profile',
    text: (
      <>
        <p>
          Start from a preset such as Bass boost or Vocal, move the sliders until it sounds right, and save it under your
          own name.
        </p>
        <p>
          Crossfade can take a fixed number of seconds or let Duckify choose the moment for each pair of songs. Songs
          from the same album follow each other without overlapping.
        </p>
      </>
    ),
    image: { ...FULL, src: 'equalizer.webp', alt: 'Settings with the equalizer turned on' },
  },
  {
    color: 'bg-orange',
    title: 'A library you can put in order',
    text: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Search inside your library and inside any playlist</li>
        <li>Group playlists into folders and drag them where you want them</li>
        <li>Select several songs at once and act on them together</li>
        <li>Removed the wrong song? Undo puts it back</li>
      </ul>
    ),
    image: { ...FULL, src: 'library.webp', alt: 'The library with playlists shown as a grid of covers' },
  },
  {
    color: 'bg-teal',
    title: 'Always know what plays next',
    text: (
      <>
        <p>
          Drag songs in the queue to change their order. Smart shuffle mixes in similar songs and marks each one as
          suggested.
        </p>
        <p>
          Pick the speakers or headphones Duckify plays on, or follow and control music that is playing on another
          Spotify Connect device.
        </p>
      </>
    ),
    image: { ...FULL, src: 'playlist.webp', alt: 'A playlist with its songs, the current song and the songs up next' },
  },
  {
    color: 'bg-green',
    title: "Small when you're busy",
    text: (
      <>
        <p>
          The mini player keeps the song and the controls in a corner. Media keys work, a sleep timer stops the music for
          you, and Duckify can start quietly with your computer.
        </p>
        <p>Follow the system's light or dark look, pick a color palette, or let the album cover choose it.</p>
      </>
    ),
    image: {
      src: 'mini.webp',
      alt: 'The mini player with the cover, song title, controls and progress',
      width: 340,
      height: 124,
      className: 'w-full max-w-[560px] justify-self-center',
    },
  },
]

export function Features() {
  return (
    <div id="features">
      {FEATURES.map(({ color, title, text, image: { src, className, ...image } }, i) => {
        const flip = i % 2 === 1
        return (
          <section key={title} className={`text-plate py-[clamp(48px,7vw,96px)] ${color}`}>
            <Wrap
              className={`grid items-center gap-[clamp(28px,5vw,72px)] ${flip ? 'md:grid-cols-[8fr_5fr]' : 'md:grid-cols-[5fr_8fr]'}`}
            >
              <div className={`space-y-4.5 ${flip ? 'md:order-2' : ''}`}>
                <h2>{title}</h2>
                {text}
              </div>
              <AppWindow src={`./assets/${src}`} loading="lazy" className={className} {...image} />
            </Wrap>
          </section>
        )
      })}
    </div>
  )
}
