import { useEffect, useRef, useState } from 'react'
import RevealText from './RevealText.jsx'
import { GRID, useSwap } from '../useSwap.js'
import { testimonials } from '../data.js'

const STAY = 5000 // ms each finished testimonial stays before the next one

// Shown until a client has a photo: add `image` to them in data.js and it replaces this.
function DefaultAvatar() {
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <circle cx="100" cy="84" r="36" />
      <path d="M28 200c0-40 32-66 72-66s72 26 72 66z" />
    </svg>
  )
}

// Text the typewriter works on: the letters typed so far, then the ones still to come (see useSwap.js).
function Typed({ children }) {
  return (
    <>
      <span className="typed">{children}</span>
      <span className="untyped" />
    </>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(() => Math.max(0, testimonials.findIndex((t) => t.first)))
  const [changing, setChanging] = useState(false)
  const [paused, setPaused] = useState(false) // mouse over the card or dots, or a dot selected with the keyboard
  const [onScreen, setOnScreen] = useState(false)
  const slider = useRef(null)
  const card = useRef(null)
  const touch = useRef(null)
  const swap = useSwap({ card, active, onDone: () => setChanging(false) })

  const show = (i) => {
    const next = (i + testimonials.length) % testimonials.length
    if (next === active) return
    setActive(next)
    setChanging(true)
    swap.current(next)
  }
  const swipe = (e) => {
    const dx = e.changedTouches[0].clientX - touch.current.x
    const dy = e.changedTouches[0].clientY - touch.current.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(active - Math.sign(dx))
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 })
    observer.observe(slider.current)
    return () => observer.disconnect()
  }, [])

  // The 5 seconds start once the text and picture have finished changing
  useEffect(() => {
    if (changing || paused || !onScreen || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => show(active + 1), STAY)
    return () => clearTimeout(timer)
  }, [active, changing, paused, onScreen]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="testimonials container" id="testimonials">
      <RevealText className="display testimonials__heading">
        {'Kind words from the people\nI’ve built products with.'}
      </RevealText>
      <div
        ref={slider}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') setPaused(true) }}
        onPointerLeave={() => setPaused(false)}
        onFocus={(e) => { if (e.target.matches(':focus-visible')) setPaused(true) }}
        onBlur={() => setPaused(false)}
      >
        <div
          className="feature reveal reveal--block"
          ref={card}
          onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
          onTouchEnd={swipe}
        >
          <div className="feature__quotes">
            {testimonials.map((t, i) => (
              <figure className="feature__quote" key={t.name} aria-hidden={i !== active}>
                <blockquote><Typed>{t.text}</Typed></blockquote>
                <figcaption>
                  <p className="feature__name"><Typed>{t.name}</Typed></p>
                  <p className="feature__role"><Typed>{t.role}</Typed></p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="feature__media">
            {testimonials.map((t, i) => (
              <div className={`feature__picture${t.image ? '' : ' feature__picture--avatar'}`} key={t.name} aria-hidden={i !== active}>
                {t.image ? <img src={t.image} alt={t.name} loading="lazy" /> : <DefaultAvatar />}
              </div>
            ))}
            <div className="feature__squares" style={{ '--grid': GRID }} aria-hidden="true">
              {Array.from({ length: GRID * GRID }, (_, i) => <span className="feature__square" key={i} />)}
            </div>
          </div>
        </div>
        <div className="dots" role="group" aria-label="Choose a testimonial">
          {testimonials.map((t, i) => (
            <button
              type="button"
              className="dots__dot"
              key={t.name}
              aria-label={`Testimonial from ${t.name}`}
              aria-current={i === active}
              onClick={() => show(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
