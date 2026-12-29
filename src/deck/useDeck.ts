import { useEffect, useRef, useState } from 'react'

/** There is no screen to ask while the build writes the HTML. */
const media = (query: string) => (typeof matchMedia === 'undefined' ? { matches: false } : matchMedia(query))

export const calm = media('(prefers-reduced-motion: reduce)')
/** The same height as the `low` variant in index.css. */
const low = media('(max-height: 500px)')

const inOut = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2)
const out = (t: number) => 1 - (1 - t) ** 4

/**
 * Full-screen slides that move one at a time: a push of the wheel or trackpad, a swipe, a key or a link.
 * The children of the returned `deck` element are the slides. `now` is the slide on the screen, -1 before the first one.
 */
export function useDeck() {
  const deck = useRef<HTMLElement>(null)
  const [now, setNow] = useState(-1)
  const goRef = useRef<(i: number) => void>(() => {})

  useEffect(() => {
    const el = deck.current!
    const slides = [...el.children] as HTMLElement[]
    const last = slides.length - 1
    const stop = new AbortController()
    const { signal } = stop
    let at = 0
    let moving = false
    let wheeled = false
    let frame = 0
    let timer = 0

    const arrive = (i: number) => {
      at = i
      setNow(i)
    }
    const drive = (on: boolean) => el.toggleAttribute('data-driven', on)

    function go(i: number, flick = false) {
      i = Math.max(0, Math.min(last, i))
      if (moving || (i === at && Math.abs(el.scrollTop - slides[i].offsetTop) < 2)) return
      if (calm.matches || low.matches) {
        el.scrollTop = slides[i].offsetTop
        return arrive(i)
      }
      moving = true
      drive(true)
      const from = el.scrollTop
      const start = performance.now()
      const length = flick ? 600 : 860 + Math.max(0, Math.min(3, Math.abs(i - at) - 1)) * 130
      timer = window.setTimeout(() => i !== at && arrive(i), flick ? 60 : length * 0.34)
      const step = (time: number) => {
        const t = Math.min(1, Math.max(0, (time - start) / length))
        // Read every time, because the window can change size on the way.
        const to = slides[i].offsetTop
        el.scrollTop = from + (to - from) * (flick ? out : inOut)(t)
        if (t < 1) {
          frame = requestAnimationFrame(step)
          return
        }
        el.scrollTop = to
        moving = false
        clearTimeout(timer)
        arrive(i)
        drive(wheeled)
      }
      step(start)
    }
    goRef.current = go

    // The slide that leaves steps back a little while the next one comes.
    function depth() {
      const height = el.clientHeight
      for (const slide of slides) {
        const stage = slide.querySelector<HTMLElement>('[data-stage]')!
        const p = (el.scrollTop - slide.offsetTop) / height
        const leaving = p > 0 && p < 1 && !calm.matches && !low.matches
        stage.style.transform = leaving ? `translateY(${p * height * 0.28}px) scale(${1 - p * 0.1})` : ''
        stage.style.opacity = leaving ? `${1 - p * 1.1}` : ''
      }
      if (moving) return
      const i = Math.max(0, slides.findLastIndex(slide => el.scrollTop + height * 0.5 >= slide.offsetTop))
      if (i !== at) arrive(i)
    }
    el.addEventListener('scroll', depth, { passive: true, signal })

    // One push is one slide. A trackpad keeps sending ever smaller steps after a push, and those are not a new one.
    let lastTime = 0
    let size = 0
    let armed = false
    let seen: { time: number; amount: number }[] = []
    el.addEventListener(
      'wheel',
      e => {
        if (e.ctrlKey || low.matches || calm.matches) return
        e.preventDefault()
        wheeled = true
        drive(true)
        const amount = Math.abs(e.deltaY)
        const time = e.timeStamp
        const gap = time - lastTime
        seen = seen.filter(step => time - step.time < 300)
        const most = Math.max(size, ...seen.map(step => step.amount))
        const fresh = gap > 900 || (gap > 240 && amount >= size && amount >= 40) || amount > most * 2.2 + 10
        seen.push({ time, amount })
        lastTime = time
        size = amount
        if (moving) armed = false
        else if (fresh) armed = true
        if (armed && amount > 3) {
          armed = false
          go(at + Math.sign(e.deltaY))
        }
      },
      { passive: false, signal },
    )

    // The slide follows the finger, and a short swipe is enough for the next one.
    let touch: { y: number; top: number; slide: number } | undefined
    el.addEventListener(
      'touchstart',
      e => {
        touch = undefined
        if (moving || low.matches || calm.matches || e.touches.length > 1) return
        touch = { y: e.touches[0].clientY, top: el.scrollTop, slide: at }
        drive(true)
      },
      { passive: true, signal },
    )
    el.addEventListener(
      'touchmove',
      e => {
        if (e.touches.length > 1 || low.matches || calm.matches) return
        if (e.cancelable) e.preventDefault()
        if (touch) el.scrollTop = touch.top + touch.y - e.touches[0].clientY
      },
      { passive: false, signal },
    )
    const lift = (e: TouchEvent) => {
      if (!touch) return
      const { y, slide } = touch
      const moved = y - e.changedTouches[0].clientY
      touch = undefined
      if (Math.abs(moved) > 6) go(slide + (e.type === 'touchend' && Math.abs(moved) > 40 ? Math.sign(moved) : 0), true)
    }
    el.addEventListener('touchend', lift, { signal })
    el.addEventListener('touchcancel', lift, { signal })

    addEventListener(
      'keydown',
      e => {
        if (e.metaKey || e.ctrlKey || e.altKey) return
        const onControl = (e.target as Element).closest('button, a')
        const steps: Record<string, number> = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, Home: -at, End: last - at }
        if (!onControl) steps[' '] = e.shiftKey ? -1 : 1
        if (!(e.key in steps)) return
        e.preventDefault()
        go(at + steps[e.key])
      },
      { signal },
    )

    const find = (hash: string) => slides.findIndex(slide => `#${slide.id}` === hash)
    document.addEventListener(
      'click',
      e => {
        const i = find((e.target as Element).closest('a')?.getAttribute('href') ?? '')
        if (i < 0) return
        e.preventDefault()
        go(i)
      },
      { signal },
    )
    // Tab into a slide brings it on the screen.
    el.addEventListener(
      'focusin',
      e => {
        const i = slides.findIndex(slide => slide.contains(e.target as Node))
        if (i >= 0 && i !== at) go(i)
      },
      { signal },
    )
    addEventListener(
      'resize',
      () => {
        if (!low.matches && !moving) el.scrollTop = slides[at].offsetTop
      },
      { signal },
    )

    // An address such as /#why opens that slide.
    const open = () => {
      const i = Math.max(0, find(location.hash))
      el.scrollTop = slides[i].offsetTop
      arrive(i)
    }
    addEventListener('hashchange', open, { signal })
    const first = requestAnimationFrame(open)

    return () => {
      stop.abort()
      cancelAnimationFrame(first)
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [])

  return { deck, now, go: (i: number) => goRef.current(i) }
}
