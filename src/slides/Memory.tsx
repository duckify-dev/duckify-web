import { after, Slide, SUB, type SlideProps } from '../deck/Slide'

/** In MB, the middle of the readings on December 28, 2026: 845 to 894 and 124 to 157. */
const SPOTIFY = 870
const DUCKIFY = 140
/** The areas of the circles are to scale, so the width follows the square root. */
const SCALE = Math.sqrt(DUCKIFY / SPOTIFY)

function Circle({ name, memory, className, scale }: { name: string; memory: number; className: string; scale?: number }) {
  return (
    <div className="flex flex-col items-center gap-[clamp(8px,1.6vh,18px)]">
      <i
        className={`block size-[min(43vh,40vw,440px)] rounded-full phone:size-[min(43vw,34vh)] ${className}`}
        style={scale ? ({ '--to': scale } as React.CSSProperties) : undefined}
      />
      <strong className="text-[clamp(20px,2.5vw,38px)] leading-[1.1] font-[650] tracking-[-0.03em] whitespace-nowrap">
        ~{memory} MB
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
        Written in Rust, with no web browser inside. On a Mac, playing in the background takes ~4.5% of one processor core.
      </p>
      <div
        className="enter flex min-h-0 w-full flex-1 items-center justify-center gap-[clamp(14px,5vw,90px)] phone:gap-2.5"
        style={after(2)}
      >
        <Circle name="Spotify app" memory={SPOTIFY} className="bg-[#3a3a3f]" />
        <Circle
          name="Duckify"
          memory={DUCKIFY}
          scale={SCALE}
          className="from-lavender to-indigo scale-(--to) bg-linear-to-b transition-transform delay-[0.55s] duration-[1.5s] ease-[cubic-bezier(0.6,0,0.1,1)] away:scale-100"
        />
      </div>
      <p className="enter max-w-[760px] text-[clamp(12px,1vw,14px)] leading-[1.45] text-[#a1a1a8]" style={after(3)}>
        Playing in the background on one MacBook Air M2, December 2026, circles to scale. Duckify counted with Soloist: 0.11.1
        for memory, 0.12.1 for the processor. Spotify 1.3.14.
      </p>
    </Slide>
  )
}
