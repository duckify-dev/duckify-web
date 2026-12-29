import { useState } from 'react'
import { Header } from './components/Header'
import { Dots } from './deck/Dots'
import { useDeck } from './deck/useDeck'
import { Colors } from './slides/Colors'
import { End } from './slides/End'
import { Game } from './slides/Game'
import { Hero } from './slides/Hero'
import { Lyrics } from './slides/Lyrics'
import { Memory } from './slides/Memory'

const NAMES = ['Duckify', 'Next to your game', 'Memory', 'Lyrics', 'Color palettes', 'Download']
/** The slides with a dark background. The one about colors says so itself. */
const DARK = [1, 2, 3]
const COLORS = 4

export function App() {
  const { deck, now, go } = useDeck()
  const [paleColors, setPaleColors] = useState(false)
  const pale = now === COLORS && paleColors
  const tone = pale ? 'indigo' : DARK.includes(now) ? 'dark' : 'light'
  return (
    <>
      <Header at="home" tone={tone} />
      <Dots names={NAMES} now={now} dark={tone === 'light'} go={go} />
      <main ref={deck} tabIndex={-1} className="deck">
        <Hero on={now === 0} />
        <Game on={now === 1} />
        <Memory on={now === 2} />
        <Lyrics on={now === 3} />
        <Colors on={now === COLORS} near={now > 0} onTone={setPaleColors} />
        <End on={now === 5} />
      </main>
    </>
  )
}
