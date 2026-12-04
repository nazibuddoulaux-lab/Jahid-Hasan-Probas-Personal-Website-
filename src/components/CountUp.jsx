import { useCallback, useEffect, useRef, useState } from 'react'

// Counts 1 → `to`, then shows the suffix (e.g. "10+").
// Restarts whenever the element scrolls into view, and every time it's hovered.
// Timing eases out (quick at first, settling at the end) and each number
// slides up into place for a soft, continuous motion.
export default function CountUp({ to = 10, suffix = '+', duration = 2000, className, style }) {
  const ref = useRef(null)
  const frame = useRef(0)
  const [value, setValue] = useState(1)
  const [done, setDone] = useState(false)

  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const reset = useCallback(() => {
    cancelAnimationFrame(frame.current)
    setValue(1)
    setDone(false)
  }, [])

  const run = useCallback(() => {
    cancelAnimationFrame(frame.current)
    if (reduceMotion()) {
      setValue(to)
      setDone(true)
      return
    }
    setValue(1)
    setDone(false)
    const start = performance.now()
    // gentle ease-out: every number is readable, the last few settle in more slowly
    const easeOut = (t) => 1 - (1 - t) * (1 - t)
    const tick = (now) => {
      // rAF's timestamp can be a hair earlier than `start`, so clamp to 0–1
      const t = Math.min(1, Math.max(0, (now - start) / duration))
      const n = Math.min(to, 1 + Math.floor(easeOut(t) * to))
      setValue(n)
      if (n >= to) {
        setDone(true) // the final number appears with its suffix straight away ("10+")
        return
      }
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [to, duration])

  // restart on entering the viewport; reset while off-screen
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) run()
        else if (!reduceMotion()) reset()
      },
      { threshold: 0.6 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame.current)
    }
  }, [run, reset])

  const label = `${value}${done ? suffix : ''}`

  return (
    <p ref={ref} className={className} style={style} aria-label={`${to}${suffix}`} onMouseEnter={run}>
      {/* keyed by the shown text so each new number replays the slide-in */}
      <span className="count-up__num" key={label} aria-hidden>
        {label}
      </span>
    </p>
  )
}
