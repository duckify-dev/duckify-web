import { useEffect, useRef } from 'react'
import { calm } from './useDeck'

/** Runs `tick` every `every` ms while `on`, and never for people who asked for less motion. */
export function useTicks(on: boolean, every: number, tick: () => void) {
  const latest = useRef(tick)
  latest.current = tick
  useEffect(() => {
    if (!on || calm.matches) return
    const timer = setInterval(() => latest.current(), every)
    return () => clearInterval(timer)
  }, [on, every])
}
