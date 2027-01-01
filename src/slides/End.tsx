import { DuckAtSea } from '../components/Sea'
import { after, Slide, SUB, type SlideProps } from '../deck/Slide'
import { LEGAL } from '../links'

export function End({ on }: SlideProps) {
  return (
    <Slide
      id="get"
      name="Download"
      on={on}
      className="bg-mint text-navy"
      behind={<DuckAtSea height={420} className="absolute bottom-0 left-0 h-[min(44vh,420px)] overflow-visible" />}
      front={
        <footer className="absolute inset-x-0 bottom-0 flex flex-wrap justify-center gap-x-5 px-5 pb-3.5 text-sm text-white">
          {LEGAL.map(({ name, href }) => (
            <a key={name} href={href} className="inline-flex min-h-9 items-center underline">
              {name}
            </a>
          ))}
          <span className="inline-flex min-h-9 items-center">Not affiliated with Spotify</span>
        </footer>
      }
    >
      <h2 className="enter">Take the duck home.</h2>
      <p className={`enter text-[#2f4a5c] ${SUB}`} style={after(1)}>
        Free, for Mac, Windows and Linux. You need Spotify Premium.
      </p>
      <a
        href="./download.html"
        style={after(2)}
        className="enter bg-navy mt-[clamp(20px,3.4vh,34px)] inline-flex min-h-12.5 items-center rounded-full px-6.5 text-[17px] font-semibold text-white"
      >
        Download Duckify
      </a>
    </Slide>
  )
}
