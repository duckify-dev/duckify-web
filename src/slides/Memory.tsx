import { after, Slide, SUB, type SlideProps } from '../deck/Slide'

/** Lowest and highest reading in MB, December 28, 2026. */
const SPOTIFY = [845, 894]
const DUCKIFY = [124, 157]
const middle = ([low, high]: number[]) => (low + high) / 2
/** The areas of the circles are to scale, so the width follows the square root. */
const SCALE = Math.sqrt(middle(DUCKIFY) / middle(SPOTIFY))

function Circle({ name, range: [low, high], className, scale }: { name: string; range: number[]; className: string; scale?: number }) {
  return (
    <div className="flex flex-col items-center gap-[clamp(8px,1.6vh,18px)]">
      <i
        className={`block size-[min(43vh,40vw,440px)] rounded-full phone:size-[min(43vw,34vh)] ${className}`}
        style={scale ? ({ '--to': scale } as React.CSSProperties) : undefined}
      />
      <strong className="text-[clamp(20px,2.5vw,38px)] leading-[1.1] font-[650] tracking-[-0.03em] whitespace-nowrap">
        {low} to {high} MB
      </strong>
      <span className="text-[#a1a1a8]">{name}</span>
    </div>
  )
}

export function Memory({ on }: SlideProps) {
  return (
    <Slide id="why" name="Memory" on={on} className="text-paper bg-black">
      <h2 className="enter">5 to 7 times less memory.</h2>
      <p className={`enter text-[#a1a1a8] ${SUB}`} style={after(1)}>
        Written in Rust, with no web browser inside. Close the window, and Duckify gives back what it doesn't need.
      </p>
      <div
        className="enter flex min-h-0 w-full flex-1 items-center justify-center gap-[clamp(14px,5vw,90px)] phone:gap-2.5"
        style={after(2)}
      >
        <Circle name="Spotify app" range={SPOTIFY} className="bg-[#3a3a3f]" />
        <Circle
          name="Duckify"
          range={DUCKIFY}
          scale={SCALE}
          className="from-lavender to-indigo scale-(--to) bg-linear-to-b transition-transform delay-[0.55s] duration-[1.5s] ease-[cubic-bezier(0.6,0,0.1,1)] away:scale-100"
        />
      </div>
      <p className="enter max-w-[760px] text-[clamp(12px,1vw,14px)] leading-[1.45] text-[#a1a1a8]" style={after(3)}>
        Playing in the background, circles to scale. One MacBook Air M2, December 28, 2026, Duckify 0.11.1 with Soloist and
        Spotify 1.3.14.
      </p>
    </Slide>
  )
}
