import { REPO } from '../links'
import { AppWindow, Button, Wrap } from './ui'

/** The five bars of the app icon, standing behind the window. `top` is the free space above each. */
const BARS = [
  { top: '11vw', colors: 'from-lavender to-indigo' },
  { top: '4vw', colors: 'from-coral to-indigo' },
  { top: '0', colors: 'from-orange to-coral' },
  { top: '10vw', colors: 'from-teal to-indigo' },
  { top: '6.5vw', colors: 'from-green to-teal' },
]

export function Hero() {
  return (
    <section className="pt-[clamp(28px,5vw,64px)] text-center">
      <Wrap>
        <h1 className="mx-auto max-w-[15ch] text-[clamp(38px,5.4vw,64px)] leading-[1.05] font-bold tracking-tight">
          A native player for your Spotify library
        </h1>
        <p className="text-soft mx-auto mt-5 text-[19px]">
          Duckify plays your music right on your Mac or Windows PC, with lyrics that follow the song, an equalizer and a
          queue you can rearrange. It is a free download. You need Spotify Premium.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button href="#download">Download Duckify</Button>
          <Button look="quiet" href={REPO}>
            View source on GitHub
          </Button>
        </div>
      </Wrap>
      <div className="relative mt-[clamp(36px,5vw,64px)] overflow-hidden px-[clamp(16px,4vw,40px)] pb-[clamp(40px,6vw,88px)]">
        <div aria-hidden className="absolute inset-0 flex justify-center gap-[4.5vw]">
          {BARS.map((bar, i) => (
            <i
              key={bar.colors}
              className={`motion-safe:animate-rise mb-[-8vw] w-[13vw] origin-bottom rounded-full bg-linear-to-b ${bar.colors}`}
              style={{ marginTop: bar.top, animationDelay: `${i * 60}ms` }}
            />
          ))}
        </div>
        <AppWindow
          className="relative mx-auto mt-[17vw] w-full max-w-[1040px]"
          src="./assets/home.webp"
          width={1280}
          height={820}
          alt="Duckify's home screen: a greeting, top songs, a large card with the song that is playing, and the queue on the right"
        />
      </div>
    </section>
  )
}
