import { useEffect, useRef } from 'react'

const FOLLOW = 85 // ms: how far the circle trails the mouse. Higher feels heavier

// The "View" circle that replaces the mouse pointer over case study cards. Not used on touch screens.
export default function ViewCursor() {
  const ref = useRef(null)

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const el = ref.current
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const mouse = { x: -200, y: -200 }
    const pos = { x: -200, y: -200 }
    let shown = false
    let frame = 0
    let last = 0

    function tick(now) {
      const ease = still.matches ? 1 : 1 - Math.exp(-Math.min(now - last, 50) / FOLLOW)
      last = now
      pos.x += (mouse.x - pos.x) * ease
      pos.y += (mouse.y - pos.y) * ease
      const resting = Math.hypot(mouse.x - pos.x, mouse.y - pos.y) < 0.1
      if (resting) Object.assign(pos, mouse)
      el.style.transform = `translate(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px)`
      frame = resting ? 0 : requestAnimationFrame(tick)
    }
    // Also runs on scroll, when cards move under a mouse that is standing still
    const check = () => {
      const card = document.elementFromPoint(mouse.x, mouse.y)?.closest('.shot, .more__card, a.work-row')
      const over = Boolean(card) && !card.closest('.strip[data-dragging]')
      if (over !== shown) {
        shown = over
        if (over) Object.assign(pos, mouse) // grow in place, not fly in from the last card
        el.classList.toggle('is-shown', over)
      }
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      mouse.x = e.clientX
      mouse.y = e.clientY
      check()
    }
    const release = () => setTimeout(check)
    const leave = () => {
      mouse.x = mouse.y = -200
      check()
    }

    document.addEventListener('pointermove', move)
    document.addEventListener('pointerup', release)
    document.addEventListener('scroll', check, { capture: true, passive: true })
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerup', release)
      document.removeEventListener('scroll', check, { capture: true })
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <div className="view-cursor" ref={ref} aria-hidden="true">
      <span>View</span>
    </div>
  )
}
