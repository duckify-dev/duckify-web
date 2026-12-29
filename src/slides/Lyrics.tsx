import { useState } from 'react'
import { after, Slide, type SlideProps } from '../deck/Slide'
import { useTicks } from '../deck/useTicks'

const LINES = [
  'The ferry left at half past nine',
  "I waved at someone else's coat",
  'The harbour kept its little lights',
  'And I kept missing the boat',
  'So take it slow, the tide is kind',
  "There's nothing here we need to chase",
  'Slow ferries always make it home',
  'Just at a softer pace',
  'The gulls have learned the timetable',
  'The rain has learned my name',
  'Tomorrow has a different ship',
  'The water stays the same',
]

export function Lyrics({ on }: SlideProps) {
  const [line, setLine] = useState(3)
  useTicks(on, 1950, () => setLine((line + 1) % LINES.length))
  return (
    <Slide id="lyrics" name="Lyrics" on={on} className="bg-[#1d1b38] text-white">
      <h2 className="enter">Every word, right on time.</h2>
      <div
        className="enter relative mt-[clamp(14px,3vh,34px)] min-h-0 w-full flex-1 overflow-hidden mask-[linear-gradient(transparent,#000_24%,#000_72%,transparent)] low:min-h-90"
        style={after(1)}
      >
        <ul
          className="ease-settle absolute inset-x-0 top-[48%] transition-transform duration-900 [--line:clamp(48px,8.6vh,88px)]"
          style={{ transform: `translateY(calc(var(--line) * ${-line - 0.5}))` }}
        >
          {LINES.map((text, i) => (
            <li
              key={text}
              className={`ease-settle grid h-(--line) place-items-center text-[clamp(21px,min(3.5vw,5.6vh),50px)] leading-[1.1] font-[650] tracking-[-0.025em] transition-[transform,opacity] duration-700 ${i === line ? '' : 'scale-92 opacity-28'}`}
            >
              {text}
            </li>
          ))}
        </ul>
      </div>
      <p className="enter max-w-[760px] text-[clamp(12px,1vw,14px)] leading-[1.45] text-[#b9b6d8]" style={after(2)}>
        Lyrics come from LRCLIB, an open database, so some songs have none. This song is made up.
      </p>
    </Slide>
  )
}
