import { useEffect } from 'react'

const GLIDE = 190 // ms: how slowly the row catches up with the hand. Higher feels heavier
const THROW = 520 // ms of extra travel after letting go of a drag
const FULL = 1.6 // px per ms at which the card motion is at its strongest
const STIFFNESS = 95 // spring behind the card motion: it swings slightly past rest, then settles
const DAMPING = 13

// Gives a sideways-scrolling row weight: it glides after the mouse, trackpad and arrow keys, and carries on when thrown.
// The speed goes to CSS as --m (-1 to 1, direction) and --s (0 to 1, strength), which move the cards in styles.css.
// Touch keeps the phone's own scrolling; only the card motion is added.
// drift: from useDrift.js, told when the visitor takes over a row that was moving with the page.
export function useGlide(row, drift) {
  useEffect(() => {
    const el = row.current
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let pos = el.scrollLeft
    let target = pos
    let seen = pos // scrollLeft as the browser stored it, to notice scrolling that is not ours
    let motion = 0
    let swing = 0
    let frame = 0
    let last = 0
    let drag = null

    const max = () => el.scrollWidth - el.clientWidth
    const takeOver = () => {
      if (!drift.current) return
      const before = el.scrollLeft
      drift.current()
      if (el.scrollLeft !== before) pos = target = seen = el.scrollLeft
    }
    const run = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const glideTo = (x) => {
      target = Math.min(Math.max(x, 0), max())
      if (still.matches) el.scrollLeft = target
      else run()
    }

    function tick(now) {
      const dt = Math.min(Math.max(now - last, 1), 50)
      last = now
      const from = pos
      if (Math.abs(el.scrollLeft - seen) > 1) {
        pos = target = seen = el.scrollLeft // touch, or the browser moving to a focused card
      } else if (pos !== target) {
        pos += (target - pos) * (1 - Math.exp(-dt / GLIDE))
        if (Math.abs(target - pos) < 0.3) pos = target
        el.scrollLeft = pos
        seen = el.scrollLeft
      }

      const pull = Math.min(Math.max((pos - from) / dt / FULL, -1), 1)
      for (let left = dt; left > 0; left -= 8) {
        const step = Math.min(left, 8) / 1000
        swing += ((pull - motion) * STIFFNESS - swing * DAMPING) * step
        motion += swing * step
      }
      motion = Math.min(Math.max(motion, -1), 1)
      const resting = pos === from && pos === target && Math.abs(motion) < 0.002 && Math.abs(swing) < 0.02
      if (resting) motion = swing = 0
      el.style.setProperty('--m', motion.toFixed(4))
      el.style.setProperty('--s', Math.abs(motion).toFixed(4))
      frame = resting ? 0 : requestAnimationFrame(tick)
    }

    const scroll = () => {
      if (still.matches) pos = target = seen = el.scrollLeft
      else run()
    }

    const wheel = (e) => {
      if (e.ctrlKey || still.matches || max() <= 0) return
      const sideways = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX
      if (Math.abs(sideways) <= Math.abs(e.shiftKey ? 0 : e.deltaY)) return // the page keeps vertical scrolling
      e.preventDefault()
      takeOver()
      glideTo(target + sideways * (e.deltaMode === 1 ? 40 : 1))
    }

    const keydown = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return
      takeOver()
      const cards = [...el.querySelectorAll('.shot')]
      const stops = cards.map((card) => Math.min(card.offsetLeft - cards[0].offsetLeft, max()))
      const next = {
        ArrowRight: stops.find((x) => x > target + 2) ?? max(),
        ArrowLeft: stops.findLast((x) => x < target - 2) ?? 0,
        Home: 0,
        End: max(),
      }[e.key]
      e.preventDefault()
      glideTo(next)
    }

    const down = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return // touch already scrolls natively
      target = pos = seen = el.scrollLeft // a click catches a gliding row
      drag = { x: e.clientX, left: pos, moved: false, trail: [] }
    }
    const move = (e) => {
      if (!drag) return
      if (!(e.buttons & 1)) return up(e) // let go outside the row
      const dx = e.clientX - drag.x
      if (!drag.moved && Math.abs(dx) > 4) {
        drag.moved = true
        takeOver()
        drag.left = pos
        el.setPointerCapture(e.pointerId)
        el.dataset.dragging = ''
      }
      if (!drag.moved) return
      drag.trail = [...drag.trail.filter((p) => e.timeStamp - p.t < 90), { x: e.clientX, t: e.timeStamp }]
      glideTo(drag.left - dx)
    }
    const up = (e) => {
      if (!drag) return
      delete el.dataset.dragging
      const trail = drag.trail.filter((p) => e.timeStamp - p.t < 90)
      if (drag.moved && trail.length > 1 && !still.matches) {
        const first = trail[0]
        glideTo(target - ((e.clientX - first.x) / Math.max(e.timeStamp - first.t, 16)) * THROW)
      }
      const done = drag
      setTimeout(() => { if (drag === done) drag = null }) // after the click event, so a drag never opens a link
      drag.trail = []
      el.removeEventListener('pointermove', move)
    }
    const press = (e) => { down(e); if (drag) el.addEventListener('pointermove', move) }
    const click = (e) => { if (drag?.moved) { e.preventDefault(); e.stopPropagation() } }
    const noNativeDrag = (e) => e.preventDefault()

    const on = [
      ['scroll', scroll, { passive: true }],
      ['wheel', wheel, { passive: false }],
      ['keydown', keydown],
      ['pointerdown', press],
      ['pointerup', up],
      ['pointercancel', up],
      ['click', click, true],
      ['dragstart', noNativeDrag],
    ]
    on.forEach(([type, fn, options]) => el.addEventListener(type, fn, options))
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', move)
      on.forEach(([type, fn, options]) => el.removeEventListener(type, fn, options))
    }
  }, [row, drift])
}
