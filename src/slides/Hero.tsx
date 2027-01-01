import { sizesOf } from '../pictures'
import { after, Slide, SUB, type SlideProps } from '../deck/Slide'

const BUTTON = 'inline-flex min-h-12.5 items-center rounded-full px-6.5 text-[17px] font-semibold'

export function Hero({ on }: SlideProps) {
  return (
    <Slide id="top" name="Duckify" on={on} className="bg-paper text-ink">
      <h1 className="enter">Music that stays out of your way.</h1>
      <p className={`enter text-[#5b5b61] ${SUB}`} style={after(1)}>
        Duckify is a small, native Spotify player for Mac, Windows and Linux.
      </p>
      <div className="enter mt-[clamp(16px,2.8vh,28px)] flex flex-wrap justify-center gap-3" style={after(2)}>
        <a href="./download.html" className={`${BUTTON} bg-indigo text-white`}>
          Download for free
        </a>
        <a href="#game" className={`${BUTTON} bg-[#e3e3e8]`}>
          See what it does
        </a>
      </div>
      <img
        src="./assets/home.webp"
        srcSet={sizesOf('./assets/home')}
        fetchPriority="high"
        sizes="(max-width: 700px) 172vw, min(max(1180px, 62vw), 88vw)"
        width="1280"
        height="820"
        alt="Duckify's home screen with the song that is playing and the queue"
        className="ease-settle mt-[clamp(22px,4.4vh,52px)] w-[min(max(1180px,62vw),88vw)] max-w-none flex-none rounded-[clamp(9px,1.1vw,16px)] shadow-[0_0_0_1px_#ffffff1c,0_40px_90px_#0000004d] transition-[translate,scale] delay-100 duration-[1.2s] away:translate-y-[34vh] away:scale-[0.86] phone:w-[172vw] phone:self-start"
      />
    </Slide>
  )
}
