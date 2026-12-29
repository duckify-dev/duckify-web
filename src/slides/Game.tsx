import { useRef, useState } from 'react'
import { Duck, Wave } from '../components/Sea'
import { after, Slide, SUB, type SlideProps } from '../deck/Slide'
import { useTicks } from '../deck/useTicks'

const WAYS = [
  { name: 'Mini player', text: 'The mini player waits in the corner, and your media keys do the rest.' },
  { name: 'Window closed', text: 'Close the window and the music plays on. Duckify waits in the menu bar or the system tray.' },
]
const COINS = [
  [880, 520],
  [945, 492],
  [1012, 484],
  [1080, 496],
]
/** The menu of the app's icon by the clock. `line` starts a new group, `more` is left out on phones. */
const MENU = [
  { name: 'Show Duckify' },
  { name: 'Previous', line: true },
  { name: 'Play / Pause' },
  { name: 'Next' },
  { name: 'Mute / Unmute', line: true, more: true },
  { name: 'Quit Duckify', line: true, more: true },
]
const BARS = [
  { y: 13, height: 10, delay: 0 },
  { y: 6, height: 24, delay: -0.5 },
  { y: 2, height: 32, delay: -0.8 },
  { y: 12, height: 12, delay: -0.5 },
  { y: 9, height: 18, delay: 0 },
]

function Scene() {
  return (
    <>
      <div
        aria-hidden
        className="bg-butter ease-settle absolute right-[9vw] bottom-[24vh] aspect-square w-[min(38vh,62vw)] rounded-full transition-transform duration-[1.8s] away:translate-y-[60vh] [@media(max-aspect-ratio:1/1)]:right-[-6vw] [@media(max-aspect-ratio:1/1)]:bottom-[44vh] [@media(max-aspect-ratio:1/1)]:w-[min(40vw,19vh)]"
      />
      <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <Wave y={585} height={15} bottom={900} className="animate-drift-slow" fill="#33568c" />
        <Wave y={640} height={15} bottom={900} className="animate-drift-back" fill="#3d70a8" />
        {COINS.map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <g className="animate-hop" style={{ animationDelay: `${i * 0.18}s` }}>
              <circle r="17" fill="#fb923c" />
              <circle r="11" fill="#ffe588" />
            </g>
          </g>
        ))}
        <Duck x={700} y={636} />
        <Wave y={700} height={14} bottom={900} className="animate-drift" fill="#4a90c2" />
        <Wave y={765} height={14} bottom={900} className="animate-drift-slow" fill="#3d70a8" />
        <Wave y={830} height={13} bottom={900} className="animate-drift-back" fill="#25477a" />
      </svg>
    </>
  )
}

function Tray({ shown }: { shown: boolean }) {
  return (
    <div
      aria-hidden
      className={`ease-settle col-start-1 row-start-1 grid origin-bottom-right justify-items-end gap-2.5 transition-[transform,opacity] duration-[0.6s,0.35s] ${shown ? '' : 'scale-70 opacity-0'}`}
    >
      <ul className="text-navy w-54 rounded-xl bg-[#f7f8fbf2] py-1.5 text-left text-[15px] leading-[30px] shadow-[0_24px_60px_#0f1b3a99] phone:w-47.5">
        {MENU.map(({ name, line, more }) => (
          <li key={name} className={`px-4 ${line ? 'border-navy/13 mt-1 border-t pt-1' : ''} ${more ? 'phone:hidden' : ''}`}>
            {name}
          </li>
        ))}
      </ul>
      <span className="text-navy grid h-9.5 w-12 place-items-center rounded-[11px] bg-[#f7f8fbf2] shadow-[0_10px_30px_#0f1b3a80]">
        <svg viewBox="0 0 36 36" width="20" height="20" fill="currentColor">
          {BARS.map(({ y, height, delay }, i) => (
            <rect
              key={i}
              x={i * 8}
              y={y}
              width="4"
              height={height}
              rx="2"
              className="animate-beat origin-center [transform-box:fill-box]"
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        </svg>
      </span>
    </div>
  )
}

export function Game({ on }: SlideProps) {
  const [way, setWay] = useState(0)
  const chosen = useRef(false)
  useTicks(on, 4500, () => {
    if (!chosen.current) setWay(1 - way)
  })
  const closed = way === 1

  return (
    <Slide
      id="game"
      name="Next to your game"
      on={on}
      className="bg-[#2b3a67] text-white"
      behind={<Scene />}
      front={
        <div className="ease-settle absolute right-[clamp(16px,4vw,56px)] bottom-[clamp(20px,5vh,52px)] grid w-[min(max(400px,20vw),84vw)] items-end justify-items-end transition-[transform,opacity] delay-600 duration-[0.9s,0.4s] away:translate-y-[60%] away:opacity-0 phone:right-[8vw] phone:bottom-[clamp(24px,6vh,60px)]">
          <img
            src="./assets/mini.webp"
            srcSet="./assets/mini-640.webp 640w, ./assets/mini.webp 1012w"
            sizes="min(max(400px, 20vw), 84vw)"
            width="1012"
            height="364"
            alt="Duckify's mini player in the corner of a game"
            className={`ease-settle col-start-1 row-start-1 w-full rounded-[18px] shadow-[0_0_0_1px_#ffffff33,0_24px_60px_#0f1b3a99] transition-[transform,opacity] duration-[0.6s,0.35s] ${closed ? 'translate-x-[18%] translate-y-[27%] scale-30 opacity-0' : ''}`}
          />
          <Tray shown={closed} />
        </div>
      }
    >
      <h2 className="enter">
        Play the game.
        <br />
        Keep the music.
      </h2>
      <div className="enter grid justify-items-center text-[#dbe6f6]" style={after(1)}>
        {WAYS.map(({ name, text }, i) => (
          <p
            key={name}
            className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-400 ${SUB} ${i === way ? '' : 'invisible opacity-0'}`}
          >
            {text}
          </p>
        ))}
      </div>
      <div
        role="group"
        aria-label="Ways to keep listening"
        style={after(2)}
        className="enter bg-navy mt-[clamp(14px,2.4vh,24px)] flex rounded-full p-1 [@media(min-width:1000px)_and_(min-height:501px)]:absolute [@media(min-width:1000px)_and_(min-height:501px)]:inset-x-0 [@media(min-width:1000px)_and_(min-height:501px)]:bottom-[clamp(20px,5vh,52px)] [@media(min-width:1000px)_and_(min-height:501px)]:m-auto [@media(min-width:1000px)_and_(min-height:501px)]:w-fit"
      >
        {WAYS.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === way}
            onClick={() => {
              chosen.current = true
              setWay(i)
            }}
            className="aria-pressed:bg-butter aria-pressed:text-navy min-h-11 cursor-pointer rounded-full px-5 text-base font-semibold transition-colors duration-300"
          >
            {name}
          </button>
        ))}
      </div>
    </Slide>
  )
}
