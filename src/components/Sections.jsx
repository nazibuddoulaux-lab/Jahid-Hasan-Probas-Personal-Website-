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
function Gallery({ shots, galleryRef }) {
  const ref = galleryRef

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
            <div className="shot__img">
              {s.src && <img src={s.src} alt={s.lead.replace(/\.$/, '')} loading="lazy" draggable={false} />}
            </div>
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

// Prev / next buttons (Figma 1405:7400): step the gallery one image at a time.
// Prev is disabled at the start, next is disabled once the last image is in view.
function GalleryNav({ galleryRef, label }) {
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const anim = useRef({ raf: 0, to: null, end: 0 })

  useEffect(() => () => cancelAnimationFrame(anim.current.raf), [])

  useEffect(() => {
    const el = galleryRef.current
    if (!el) return
    const update = () => {
      const max = el.scrollWidth - el.clientWidth
      setAtStart(el.scrollLeft <= 1)
      setAtEnd(el.scrollLeft >= max - 1)
    }
    // the visitor grabbing or wheel-scrolling the gallery takes over from a running slide
    const stopSlide = () => {
      cancelAnimationFrame(anim.current.raf)
      anim.current.to = null
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    el.addEventListener('pointerdown', stopSlide)
    el.addEventListener('wheel', stopSlide, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      el.removeEventListener('pointerdown', stopSlide)
      el.removeEventListener('wheel', stopSlide)
      ro.disconnect()
    }
  }, [galleryRef])

  const go = (dir) => {
    const el = galleryRef.current
    const track = el.firstElementChild
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0
    // scroll positions that line each image up with the case study title
    const stops = [...track.children].map((shot) => shot.offsetLeft - pad)
    const max = el.scrollWidth - el.clientWidth
    // count from where a running slide is heading, so quick repeated clicks keep stepping
    const sliding = anim.current.to !== null && performance.now() < anim.current.end
    const x = sliding ? anim.current.to : el.scrollLeft
    const next = dir > 0 ? stops.find((s) => s > x + 2) : [...stops].reverse().find((s) => s < x - 2)
    const to = Math.min(max, Math.max(0, next ?? (dir > 0 ? max : 0)))
    slideTo(el, to)
  }

  // ease-out slide: starts fast, then slows down gradually until it stops
  const slideTo = (el, to) => {
    cancelAnimationFrame(anim.current.raf)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.scrollLeft = to
      return
    }
    const from = el.scrollLeft
    const dist = to - from
    const duration = Math.min(2000, 1450 + Math.abs(dist) * 0.3)
    // cubic ease-out over a long time: a calm start that keeps easing off all the way to the stop
    const easeOut = (t) => 1 - (1 - t) ** 3
    const start = performance.now()
    anim.current.to = to
    anim.current.end = start + duration
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      el.scrollLeft = from + dist * easeOut(t)
      if (t < 1) anim.current.raf = requestAnimationFrame(tick)
      else anim.current.to = null
    }
    anim.current.raf = requestAnimationFrame(tick)
  }

  return (
    <div className="gallery-nav">
      <button type="button" className="gallery-nav__btn" onClick={() => go(-1)} disabled={atStart} aria-label={`Previous ${label} image`}>
        <img src="/assets/icon-chevron-left.svg" alt="" width="16" height="16" />
      </button>
      <button type="button" className="gallery-nav__btn" onClick={() => go(1)} disabled={atEnd} aria-label={`Next ${label} image`}>
        <img src="/assets/icon-chevron-right.svg" alt="" width="16" height="16" />
      </button>
    </div>
  )
}

// Where each row's hover card sits. All cards stay on the right half of the list, clear of the
// titles and tags on the left and the +/− icons on the far right; each one has its own small
// offset and tilt so they look casually scattered (first spot = Figma 1405:10864).
const PREVIEW_SPOTS = [
  { x: 'calc(50% + 21px)', y: 22, rot: -4 },
  { x: 'calc(50% + 150px)', y: 6, rot: 5 },
  { x: 'calc(50% + 70px)', y: 30, rot: -2.5 },
  { x: 'calc(50% + 175px)', y: 14, rot: 6 },
  { x: 'calc(50% + 40px)', y: 0, rot: 3.5 },
  { x: 'calc(50% + 125px)', y: 26, rot: -5.5 },
  { x: 'calc(50% + 55px)', y: 10, rot: 4.5 },
  { x: 'calc(50% + 160px)', y: 32, rot: -3.5 },
  { x: 'calc(50% + 30px)', y: 4, rot: -6 },
  { x: 'calc(50% + 100px)', y: 18, rot: 2 },
]

// One row of the case-study list. The row opens and closes the case study under it
// (description, prev / next buttons and gallery).
function CaseStudy({ p, i, open, onToggle }) {
  const galleryRef = useRef(null)
  const panelId = `case-${i}`
  const previewRef = useRef(null)
  const spot = PREVIEW_SPOTS[i % PREVIEW_SPOTS.length]
  const previewStyle = { '--px': spot.x, '--py': `${spot.y}px`, '--rot': `${spot.rot}deg` }

  // Place the hover card so it is always fully visible: inside the case-study list AND on screen
  // (below the top bar, above the bottom edge). It starts from its scattered spot and, when that
  // doesn't fit, slides towards the free space. Re-run while scrolling so it never gets cut off.
  const scrollWatch = useRef(null)

  const placePreview = () => {
    const card = previewRef.current
    const bar = card?.parentElement
    const list = bar?.closest('.work')
    if (!card || !list || !card.offsetHeight) return
    const zoom = card.currentCSSZoom || 1
    const barTop = bar.getBoundingClientRect().top
    const rel = (screenY) => (screenY - barTop) / zoom // screen px → px relative to this row
    const M = 24 // room for the tilt and shadow
    const h = card.offsetHeight

    const listRect = list.getBoundingClientRect()
    const listTop = rel(listRect.top) + M
    const listBottom = rel(listRect.bottom) - parseFloat(getComputedStyle(list).paddingBottom) - M
    const nav = document.querySelector('.nav')
    const viewTop = rel(nav ? nav.getBoundingClientRect().bottom : 0) + M
    const viewBottom = rel(window.innerHeight) - M

    const lo = Math.max(listTop, viewTop)
    const hi = Math.min(listBottom, viewBottom) - h
    let y
    if (viewBottom - viewTop < h) {
      y = (viewTop + viewBottom - h) / 2 // screen shorter than the card: centre it
    } else if (hi < lo) {
      // too little of the list is on screen to hold the card: stay fully on screen, as close
      // to the list as possible
      const nearList = listTop > viewTop ? listTop : listBottom - h
      y = Math.min(viewBottom - h, Math.max(viewTop, nearList))
    } else {
      y = Math.min(hi, Math.max(lo, spot.y)) // slide towards the free space
    }
    card.style.setProperty('--py', `${Math.round(y)}px`)
  }

  const onEnter = () => {
    placePreview()
    if (scrollWatch.current) return
    let frame = 0
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => ((frame = 0), placePreview()))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    scrollWatch.current = () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }

  const onLeave = () => {
    scrollWatch.current?.()
    scrollWatch.current = null
  }

  useEffect(() => () => scrollWatch.current?.(), [])

  return (
    <section className={`case${open ? ' is-open' : ''}`}>
      <h2 className="case__bar">
        <button type="button" className="case__toggle" aria-expanded={open} aria-controls={panelId} onClick={onToggle} onPointerEnter={onEnter} onPointerLeave={onLeave}>
          <span className="case__title">{p.title}</span>
          <span className="case__tag">{p.tag}</span>
          <span className="case__icon" aria-hidden />
        </button>
        {/* hover picture; projects without one yet show a placeholder card */}
        {p.preview ? (
          <img ref={previewRef} className="case__preview" src={p.preview} alt="" aria-hidden loading="lazy" style={previewStyle} />
        ) : (
          <span ref={previewRef} className="case__preview case__preview--placeholder" aria-hidden style={previewStyle} />
        )}
      </h2>
      <div className="case__panel" id={panelId} inert={open ? undefined : ''}>
        <div className="case__panel-inner">
          <div className="project__head">
            <div>
              <p>{p.description}</p>
            </div>
            <GalleryNav galleryRef={galleryRef} label={p.title} />
          </div>
          <Gallery shots={p.shots} galleryRef={galleryRef} />
        </div>
      </div>
    </section>
  )
}

// Case studies as an accordion list (Figma 1405:9259): every row starts closed.
export function Work() {
  const [open, setOpen] = useState(() => new Set())
  const rootRef = useRef(null)

  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })

  // Once the whole list has scrolled out of view, close every case study so the section is back
  // in its starting state when the visitor returns. If the list is above the screen, shift the
  // scroll position by the height it lost so the page doesn't jump.
  useEffect(() => {
    if (open.size === 0) return
    const el = rootRef.current
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) return
      const above = e.boundingClientRect.bottom <= 0
      const before = el.getBoundingClientRect().height
      const y = window.scrollY
      el.classList.add('is-resetting') // close instantly, without the open/close animation
      flushSync(() => setOpen(new Set()))
      if (above) {
        // set from the saved position: some browsers already re-anchor the scroll on their own
        const lost = before - el.getBoundingClientRect().height
        window.scrollTo({ top: y - lost, behavior: 'instant' })
      }
      requestAnimationFrame(() => el.classList.remove('is-resetting'))
    })
    // (its first report comes right away, while the list is still on screen, and is ignored)
    io.observe(el)
    return () => io.disconnect()
  }, [open])

  return (
    <div id="work" ref={rootRef} className="work">
      {projects.map((p, i) => (
        <CaseStudy key={p.title} p={p} i={i} open={open.has(i)} onToggle={() => toggle(i)} />
      ))}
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
