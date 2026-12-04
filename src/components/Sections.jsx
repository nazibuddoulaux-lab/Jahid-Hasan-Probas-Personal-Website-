import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { partnerCards, projects, reviews, faqs, socials } from '../data.js'

// Show reel (1389:5788): demo video from the JHP website, cropped to fill the 1417 × 845 frame.
// Plays muted on a loop only while on screen; with reduced motion it stays paused with controls.
export function Showreel() {
  const ref = useRef(null)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const video = ref.current
    if (!video || reduced) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {})
      else video.pause()
    })
    io.observe(video)
    return () => io.disconnect()
  }, [reduced])

  return (
    <section className="showreel" aria-label="Show reel">
      <div className="showreel__frame">
        <video
          ref={ref}
          src="/media/showreel.mp4"
          muted
          loop
          playsInline
          preload="metadata"
          controls={reduced}
          aria-label="Show reel: designers sketching a website layout"
        />
      </div>
    </section>
  )
}

// Partner cards (1389:6111)
// On first view the circles draw in one after another (outer → inner), then the icon settles in
// with a spin. `step` offsets the sequence; --card staggers the three cards.

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// current rotation of an element in degrees (from the `rotate` property, which stays separate
// from the reveal's `transform` scale)
const angleOf = (el) => parseFloat(getComputedStyle(el).rotate) || 0

// Spin like a wheel: fast start, long smooth slow-down, always stopping upright.
function spinIcon(el) {
  if (!el || reducedMotion()) return
  const from = angleOf(el)
  el.getAnimations().forEach((a) => a.cancel())
  const to = Math.ceil((from + 720) / 360) * 360 // ~2 turns, landing on a full turn
  const anim = el.animate([{ rotate: `${from}deg` }, { rotate: `${to}deg` }], {
    duration: 1800,
    easing: 'cubic-bezier(0.1, 0.75, 0.2, 1)',
    fill: 'forwards',
  })
  anim.onfinish = () => {
    el.style.rotate = '0deg' // a full turn looks identical; keep the angle small
    anim.cancel()
  }
}

// Mouse left mid-spin: glide forward to the next upright position instead of snapping back.
function settleIcon(el) {
  if (!el || !el.getAnimations().length) return
  const from = angleOf(el)
  el.getAnimations().forEach((a) => a.cancel())
  const to = Math.ceil(from / 360) * 360
  const remaining = to - from
  if (remaining < 1) {
    el.style.rotate = '0deg'
    return
  }
  const anim = el.animate([{ rotate: `${from}deg` }, { rotate: `${to}deg` }], {
    duration: Math.min(700, Math.max(300, remaining * 2)),
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    fill: 'forwards',
  })
  anim.onfinish = () => {
    el.style.rotate = '0deg'
    anim.cancel()
  }
}

function Ring({ children, step, card, shown }) {
  const iconRef = useRef(null)

  // first reveal: spin once the icon has faded in
  useEffect(() => {
    if (!shown) return
    const delay = (card * 0.22 + (step + 3) * 0.14) * 1000 + 250
    const t = window.setTimeout(() => spinIcon(iconRef.current), delay)
    return () => window.clearTimeout(t)
  }, [shown, card, step])

  return (
    <div
      className="ring ring--1"
      style={{ '--d': step }}
      onMouseEnter={() => spinIcon(iconRef.current)}
      onMouseLeave={() => settleIcon(iconRef.current)}
    >
      <div className="ring ring--2" style={{ '--d': step + 1 }}>
        <div className="ring ring--3" style={{ '--d': step + 2 }}>
          <div className="ring__logo" style={{ '--d': step + 3 }}>
            <span className="ring__spin" ref={iconRef}>
              {children}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function PartnerCards() {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  // play the reveal once, when the cards first come into view
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className={`cards${shown ? ' is-in' : ''}`} ref={ref}>
      {partnerCards.map((c, i) => (
        <article className="card" key={c.title} style={{ '--card': i }}>
          <div className="card__bg" aria-hidden>
            <img src="/assets/card-texture.png" alt="" />
          </div>
          <img className="card__abstract" src="/assets/card-abstract.svg" alt="" aria-hidden />
          <div className="card__logos">
            <Ring step={0} card={i} shown={shown}>
              <img className="card__dx" src="/assets/card-dx.svg" alt="DigitX" />
            </Ring>
            <img className="card__plus" src="/assets/card-plus.svg" alt="" width="40" height="40" style={{ '--d': 3.5 }} />
            <Ring step={4} card={i} shown={shown}>
              <img src={c.logo} alt="" width="34" height="34" />
            </Ring>
          </div>
          <div className="card__text">
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
        </article>
      ))}
    </section>
  )
}

// Project gallery row: drag/scroll horizontally; starts at its first image, aligned with the title.
function Gallery({ shots }) {
  const ref = useRef(null)

  // mouse drag-to-scroll
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let startX = 0
    let startScroll = 0
    let down = false
    const onDown = (e) => {
      if (e.pointerType !== 'mouse') return
      down = true
      startX = e.clientX
      startScroll = el.scrollLeft
      el.classList.add('is-dragging')
    }
    const onMove = (e) => {
      // clientX is in screen px; divide by the page zoom to get the gallery's own px
      if (down) el.scrollLeft = startScroll - (e.clientX - startX) / (el.currentCSSZoom || 1)
    }
    const onUp = () => {
      down = false
      el.classList.remove('is-dragging')
    }
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [])

  return (
    <div className="gallery" ref={ref}>
      <div className="gallery__track">
        {shots.map((s, i) => (
          <figure className={`shot shot--${s.size}`} key={i}>
            <div className="shot__img" />
            <figcaption>
              <span className="shot__lead">{s.lead}</span>
              {s.rest}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

const INITIAL_PROJECTS = 3

function Project({ p, headingRef, reveal, style }) {
  return (
    <section
      className={`project${p.tinted ? ' project--tinted' : ''}${reveal ? ' project--reveal' : ''}`}
      style={style}
    >
      <div className="project__head">
        <div>
          <h2 ref={headingRef} tabIndex={headingRef ? -1 : undefined}>
            {p.title}
          </h2>
          <p>{p.description}</p>
        </div>
        <span className="tag">{p.tag}</span>
      </div>
      <Gallery shots={p.shots} />
    </section>
  )
}

// First 3 case studies, then "Show More" reveals the rest.
export function Work() {
  const [expanded, setExpanded] = useState(false)
  const firstNewRef = useRef(null)
  const rootRef = useRef(null)
  const visible = expanded ? projects : projects.slice(0, INITIAL_PROJECTS)

  // Once the whole case-study list has scrolled out of view, fold it back to the first 3 so it's
  // in its starting state (with Show More) when the visitor comes back. If the list is above the
  // screen, shift the scroll position by the height it lost so the page doesn't jump.
  useEffect(() => {
    if (!expanded) return
    const el = rootRef.current
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) return
      const above = e.boundingClientRect.bottom <= 0
      const before = el.getBoundingClientRect().height
      const y = window.scrollY
      flushSync(() => setExpanded(false))
      if (above) {
        // set from the saved position: some browsers already re-anchor the scroll on their own
        const lost = before - el.getBoundingClientRect().height
        window.scrollTo({ top: y - lost, behavior: 'instant' })
      }
    })
    // (its first report comes right away, while the list is still on screen, and is ignored)
    io.observe(el)
    return () => io.disconnect()
  }, [expanded])

  const showMore = () => {
    setExpanded(true)
    // keyboard / screen-reader users land on the first newly shown case study
    requestAnimationFrame(() => firstNewRef.current?.focus({ preventScroll: true }))
  }

  return (
    <div id="work" ref={rootRef} className={expanded ? 'work is-expanded' : 'work'}>
      {visible.map((p, i) => (
        <Project
          key={p.title + i}
          p={p}
          reveal={i >= INITIAL_PROJECTS}
          style={i >= INITIAL_PROJECTS ? { '--i': i - INITIAL_PROJECTS } : undefined}
          headingRef={i === INITIAL_PROJECTS ? firstNewRef : undefined}
        />
      ))}
      {!expanded && projects.length > INITIAL_PROJECTS && (
        <div className="work__more">
          <button type="button" className="btn-outline" onClick={showMore} aria-expanded="false">
            Show More
          </button>
        </div>
      )}
    </div>
  )
}

// Why me (1389:6172)
export function WhyMe() {
  return (
    <section className="why" id="why-me">
      <div className="why__text">
        <h2>Why Me?</h2>
        <p>
          I’m a designer with 8+ years of experience, but honestly—I do this because I love it. I enjoy playing with
          ideas, pixels, and problems, and somehow turning all that fun into clean, usable products. I’m a designer with
          8+ years of experience, but honestly—I do this because I love it. I enjoy playing with ideas, pixels, and
          problems.
        </p>
      </div>
      <div className="why__img" />
    </section>
  )
}

// Testimonials (1389:6178 + 1389:6192)
function Stars() {
  return (
    <div className="stars" aria-label="4.5 out of 5 stars">
      {[0, 1, 2, 3].map((i) => (
        <img key={i} src="/assets/star.svg" alt="" width="20" height="20" />
      ))}
      <img src="/assets/star-half.svg" alt="" width="20" height="20" />
    </div>
  )
}

export function Testimonials() {
  return (
    <section id="testimonials">
      <div className="testimonial">
        <div className="testimonial__text">
          <div>
            <blockquote>
              They brought incredible value to our agency marketplace. With a focus on usability and scalability, they
              crafted a design system that <br />
              allows us to easily onboard new agencies
            </blockquote>
            <p className="testimonial__name">Sophia Chang</p>
          </div>
          <img src="/assets/microsoft.svg" alt="Microsoft" width="171" height="36" />
        </div>
        <img className="testimonial__img" src="/assets/testimonial.png" alt="Sophia Chang" />
      </div>

      <div className="reviews">
        {reviews.map((r) => (
          <article className="review" key={r.name}>
            <div className="review__top">
              <Stars />
              <p>{r.text}</p>
            </div>
            <div className="review__bottom">
              <span className="avatar">
                <img className="avatar__ill" src="/assets/avatar-illustration.svg" alt="" />
                <img className="avatar__img" src="/assets/avatar.svg" alt="" />
              </span>
              <span className="review__name">{r.name}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

// FAQ accordion (1389:6023)
export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq" id="faq">
      <h2>I design because it’s fun. turns out, it works too.</h2>
      <div className="faq__list">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <div className={`faq__item${isOpen ? ' is-open' : ''}`} key={i}>
              <button
                className="faq__q"
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="faq__star" aria-hidden>
                  ✦
                </span>
                <span className="faq__label">{f.q}</span>
                <span className="faq__icon" aria-hidden />
              </button>
              <div className="faq__a" id={`faq-a-${i}`} role="region" hidden={!isOpen}>
                {f.a.map((line, j) => (
                  <p key={j}>{line}</p>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

// Follow me (1389:6541)
export function Follow() {
  return (
    <footer className="follow" id="contact">
      <p className="follow__title">Follow me on</p>
      <div className="follow__links">
        {socials.map((s) => (
          <a key={s.label} href={s.href} className="follow__link">
            <img src={s.icon} alt="" width={s.w} height="24" />
            {s.label}
          </a>
        ))}
      </div>
    </footer>
  )
}
