import { useEffect, useRef, useState } from 'react'
import { after, Slide, SUB, type SlideProps } from '../deck/Slide'
import { sizesOf } from '../pictures'
import { useTicks } from '../deck/useTicks'

type Palette = { id: string; name: string; color: string; cover?: boolean; paleText?: boolean }

/** The app's own palettes. The first ones are what it takes from these covers. */
const PALETTES: Palette[] = [
  { id: 'cover3', name: 'Copper Sun', color: '#e5743f', cover: true },
  { id: 'cover1', name: 'Glasshouse', color: '#1db37b', cover: true },
  { id: 'cover4', name: 'Soft Machinery', color: '#9793f5', cover: true },
  { id: 'cover0', name: 'Slow Ferries', color: '#7b99cf', cover: true },
  { id: 'indigo', name: 'Indigo', color: '#5e5ce6', paleText: true },
  { id: 'green', name: 'Green', color: '#4ade80' },
  { id: 'red', name: 'Red', color: '#ff6961' },
  { id: 'teal', name: 'Teal', color: '#2dd4bf' },
  { id: 'orange', name: 'Orange', color: '#fb923c' },
  { id: 'doomsday', name: 'Doomsday', color: '#37822f', paleText: true },
]
const TOUR = ['cover3', 'cover1', 'cover4', 'cover0', 'red', 'teal', 'doomsday']
const LOOKS = './assets/looks'
const SIZES = '(max-width: 700px) 172vw, min(max(1120px, 62vw), 88vw)'

const picture = (theme: string, id: string) => ({
  src: `${LOOKS}/${theme}-${id}.webp`,
  srcSet: sizesOf(`${LOOKS}/${theme}-${id}`),
  sizes: SIZES,
})

function load(theme: string, id: string) {
  const image = new Image()
  const { src, srcSet, sizes } = picture(theme, id)
  image.sizes = sizes
  image.srcset = srcSet
  image.src = src
  return image.decode().catch(() => {})
}

function Swatch({ palette: { id, name, color, cover }, picked, onPick }: { palette: Palette; picked: boolean; onPick: () => void }) {
  return (
    <button
      type="button"
      aria-label={cover ? `Color from the cover of ${name}` : name}
      aria-pressed={picked}
      onClick={onPick}
      className="group grid size-11 cursor-pointer place-items-center"
    >
      <i
        className={`size-7 bg-cover transition-[box-shadow,transform] duration-250 group-aria-pressed:scale-90 group-aria-pressed:shadow-[0_0_0_3px_#1d1d1f,0_0_0_5px_#fff] ${cover ? 'rounded-lg' : 'rounded-full'}`}
        style={cover ? { backgroundImage: `url(${LOOKS}/${id}.webp)` } : { backgroundColor: color }}
      />
    </button>
  )
}

/** The pictures wait until the slide is `near`. `onTone` tells the header whether the text on this slide is pale. */
export function Colors({ on, near, onTone }: SlideProps & { near: boolean; onTone: (pale: boolean) => void }) {
  const [picked, setPicked] = useState('cover3')
  // Every palette shown so far, the current one last. Its pictures are fetched when it is first picked.
  const [shown, setShown] = useState(['cover3'])
  const chosen = useRef(false)
  const wanted = useRef(picked)

  const current = shown.at(-1)!
  const { color, paleText = false } = PALETTES.find(({ id }) => id === current)!
  useEffect(() => onTone(paleText), [paleText, onTone])

  async function pick(id: string) {
    wanted.current = id
    setPicked(id)
    await Promise.all([load('light', id), load('dark', id)])
    if (wanted.current === id) setShown(before => [...before.filter(other => other !== id), id])
  }
  useTicks(on, 2500, () => {
    if (!chosen.current) pick(TOUR[(TOUR.indexOf(picked) + 1) % TOUR.length])
  })

  const swatches = (cover: boolean) =>
    PALETTES.filter(palette => !!palette.cover === cover).map(palette => (
      <Swatch
        key={palette.id}
        palette={palette}
        picked={palette.id === picked}
        onPick={() => {
          chosen.current = true
          pick(palette.id)
        }}
      />
    ))
  const group = 'bg-ink flex items-center gap-0.5 rounded-full px-1.5 py-1 text-white'

  return (
    <Slide
      id="colors"
      name="Color palettes"
      on={on}
      style={{ backgroundColor: color }}
      className={`transition-colors duration-600 ${paleText ? 'text-white' : 'text-ink'}`}
    >
      <h2 className="enter">The cover picks the color.</h2>
      <p className={`enter ${SUB}`} style={after(1)}>
        Duckify can take its color from the album that is playing. Or choose one of six yourself, in light, dark or pure black.
      </p>
      <div role="group" aria-label="Color palette" className="enter mt-[clamp(12px,2.2vh,24px)] flex flex-wrap justify-center gap-2.5" style={after(2)}>
        <div className={group}>
          <span className="pr-2 pl-3 text-[15px] font-semibold whitespace-nowrap">From the cover</span>
          {swatches(true)}
        </div>
        <div className={group}>{swatches(false)}</div>
      </div>
      <div className="ease-settle relative mt-[clamp(16px,3vh,38px)] aspect-[128/82] w-[min(max(1120px,62vw),88vw)] flex-none overflow-hidden rounded-[clamp(9px,1.1vw,16px)] shadow-[0_0_0_1px_#0000001a,0_40px_90px_#0000004d] transition-[transform,opacity] delay-80 duration-[1.2s,0.65s] [--cut-bottom:42%] [--cut-top:58%] away:opacity-0 away:[transform:rotateX(28deg)_translateY(16vh)_scale(0.88)] phone:w-[172vw] phone:self-start phone:[--cut-bottom:21%] phone:[--cut-top:33%]">
        {shown.map((id, i) => (
          <div key={id} className={i === shown.length - 1 && i > 0 ? 'animate-fade' : ''} style={{ position: 'absolute', inset: 0, zIndex: i }}>
            <img
              {...picture('light', id)}
              loading={near ? 'eager' : 'lazy'}
              alt={id === current ? 'A playlist in Duckify in the color you pick, one half in the light theme' : ''}
              className="absolute inset-0 h-full w-full"
            />
            <img
              {...picture('dark', id)}
              loading={near ? 'eager' : 'lazy'}
              alt={id === current ? 'and the other half in the dark theme' : ''}
              className="absolute inset-0 h-full w-full [clip-path:polygon(var(--cut-top)_0,100%_0,100%_100%,var(--cut-bottom)_100%)]"
            />
          </div>
        ))}
      </div>
    </Slide>
  )
}
