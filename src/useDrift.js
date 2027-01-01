import { useEffect, useRef } from 'react'

const DISTANCE = 0.15 // the furthest the row moves, as a share of the screen width
const FOLLOW = 140 // ms: how softly it follows the page scroll. Higher feels heavier

// Moves a row of cards slightly to the left as the page scrolls down, and back when scrolling up.
// The row stays in its own place until all of it is on screen, and has moved the full distance once half of it has left at the top.
// Returns a function for useGlide to call when the visitor moves the row by hand: from then on, the row is theirs.
export function useDrift(row) {
  const take = useRef(null)
  useEffect(() => {
    const el = row.current
    const track = el.firstElementChild
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let x = 0
    let taken = false
    let frame = 0
    let last = 0

    const goal = () => {
      if (taken || still.matches) return 0
      const { top, height } = el.getBoundingClientRect()
      const start = Math.max(0, innerHeight - height)
      const moved = (start - top) / (start + height / 2)
      return -Math.min(1, Math.max(0, moved)) * DISTANCE * document.documentElement.clientWidth
    }
    const place = () => { track.style.transform = x ? `translateX(${x.toFixed(2)}px)` : '' }
    function tick(now) {
      const to = goal()
      x += (to - x) * (1 - Math.exp(-Math.min(now - last, 50) / FOLLOW))
      last = now
      if (Math.abs(to - x) < 0.1) x = to
      place()
      frame = x === to ? 0 : requestAnimationFrame(tick)
    }
    const update = () => {
      if (frame || !el.offsetParent || x === goal()) return // no offsetParent: a case study page is open
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    // Swap the shift for real scrolling of the same size: nothing jumps, and the first card can still be reached
    take.current = () => {
      if (taken) return
      taken = true
      cancelAnimationFrame(frame)
      frame = 0
      const shift = -x
      x = 0
      place()
      el.scrollLeft += shift
    }
    // Swiped on a touch screen: setting the scroll position would stop the swipe, so ease the shift away instead
    const swiped = () => {
      if (taken) return
      taken = true
      update()
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    el.addEventListener('scroll', swiped, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
      el.removeEventListener('scroll', swiped)
      take.current = null
      track.style.transform = ''
    }
  }, [row])
  return take
}
