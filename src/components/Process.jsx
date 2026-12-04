import { useEffect, useRef, useState } from 'react'

// My Work Process (Figma 1398:5325) + values heading (1389:6177)
//
// An oil bubble sits on one step at a time:
// - every 5s it pops and a new bubble forms on the next step (paused while the mouse is over the row,
//   and restarted 5s after the mouse leaves)
// - hovering the bubble stirs the tiny bubbles inside it; the main bubble stays where it is
// - pressing and dragging the bubble moves it; it snaps to and stays on the step you drop it on
// The bubble is filled with thick mustard oil; air bubbles and refracted light drift inside it.

const STEPS = [
  { label: 'Understand' },
  { label: 'Define' },
  { label: 'Ideate', sub: 'Wireframe' },
  { label: 'Final Mockup' },
  { label: 'Test' },
  { label: 'Approval' },
  { label: 'Delivery' },
]
const GAP = 155 // distance between step centres (design px)
const SIZE = 190
const MAX_X = (STEPS.length - 1) * GAP
const HOLD_MS = 5000
const POP_MS = 520

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

// ---------------------------------------------------------------------------
// Inner liquid: small air bubbles drifting slowly through thick mustard oil (canvas, clipped to the circle)

const LIGHT = { x: SIZE * 0.36, y: SIZE * 0.26 } // where light enters the oil (upper left)

function makeParticles() {
  const rand = (a, b) => a + Math.random() * (b - a)
  // many fine specks, lots of small bubbles, some medium and a few larger ones, like air trapped in oil
  const sizes = [...Array(64)].map(() => rand(0.7, 2))
    .concat([...Array(42)].map(() => rand(2.3, 4.4)), [...Array(14)].map(() => rand(4.6, 7.5)), [...Array(4)].map(() => rand(8, 11)))
    .sort((p, q) => q - p) // place the big ones first so the small ones fill the gaps around them
  const placed = []
  const R = SIZE / 2 - 9
  return sizes.map((r) => {
    // best-candidate sampling: of a few random points, keep the one farthest from its neighbours,
    // so bubbles spread out around every side of the circle instead of clumping
    let best = null
    let bestGap = -Infinity
    for (let k = 0; k < 12; k++) {
      const a = Math.random() * Math.PI * 2
      const d = Math.sqrt(Math.random()) * (R - r - 2)
      const x = SIZE / 2 + Math.cos(a) * d
      const y = SIZE / 2 + Math.sin(a) * d
      let gap = Infinity
      for (const o of placed) gap = Math.min(gap, Math.hypot(o.x - x, o.y - y) - o.r - r)
      if (gap > bestGap) {
        bestGap = gap
        best = { x, y }
      }
    }
    const p = {
      ...best,
      r,
      vx: 0,
      vy: 0,
      phase: Math.random() * 1000,
      // every bubble catches the light a little differently
      squash: rand(0.86, 1), // slightly oval, as bubbles in thick oil are
      tilt: rand(0, Math.PI),
      wob: rand(0.004, 0.012), // how fast its shape breathes
      rim: rand(0.4, 0.9),
      glint: {
        size: rand(0.12, 0.34),
        stretch: rand(0.35, 0.8),
        angle: rand(-1.1, -0.3),
        dist: rand(0.3, 0.55),
        spin: rand(-0.5, 0.5), // offset from the light direction
        alpha: rand(0.45, 1),
      },
      second: Math.random() < 0.35 ? { size: rand(0.06, 0.12), alpha: rand(0.4, 0.8), spin: rand(-0.6, 0.6) } : null,
      bounce: { start: rand(0.05, 0.35) * Math.PI, span: rand(0.2, 0.5) * Math.PI, alpha: rand(0.12, 0.4) },
      speck: rand(0.35, 0.95),
    }
    placed.push(p)
    return p
  })
}

// soft golden light patches drifting through the oil (refracted light), drawn under the bubbles
function makeCaustics() {
  const rand = (a, b) => a + Math.random() * (b - a)
  return [
    { x: 0.38, y: 0.3, rx: 0.3, ry: 0.18, a: 0.2 },
    { x: 0.6, y: 0.78, rx: 0.34, ry: 0.13, a: 0.24 },
    { x: 0.72, y: 0.45, rx: 0.14, ry: 0.22, a: 0.1 },
    { x: 0.28, y: 0.62, rx: 0.12, ry: 0.09, a: 0.12 },
    { x: 0.5, y: 0.52, rx: 0.2, ry: 0.12, a: 0.07 },
  ].map((k) => ({ ...k, phase: rand(0, 1000), speed: rand(0.002, 0.005), tilt: rand(-0.6, 0.6) }))
}

function drawCaustic(ctx, k, t) {
  const x = SIZE * (k.x + Math.sin(t * k.speed + k.phase) * 0.04)
  const y = SIZE * (k.y + Math.cos(t * k.speed * 0.8 + k.phase) * 0.03)
  const breathe = 1 + Math.sin(t * k.speed * 1.7 + k.phase) * 0.15
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(k.tilt + Math.sin(t * k.speed + k.phase) * 0.2)
  ctx.scale(k.rx * breathe, k.ry)
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, SIZE)
  g.addColorStop(0, `rgba(255, 206, 96, ${k.a})`)
  g.addColorStop(0.45, `rgba(240, 170, 50, ${k.a * 0.45})`)
  g.addColorStop(1, 'rgba(240, 170, 50, 0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(0, 0, SIZE, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

function drawParticle(ctx, p, t) {
  const { x, y, r } = p
  // bubbles nearer the light are brighter; deeper ones are dimmer and warmer
  const lit = clamp(1.15 - Math.hypot(x - LIGHT.x, y - LIGHT.y) / (SIZE * 0.85), 0.35, 1)
  if (r < 2.1) {
    // tiny specks: a soft point of light, each its own brightness
    ctx.fillStyle = `rgba(255, 236, 180, ${p.speck * lit})`
    ctx.beginPath()
    ctx.arc(x, y, r * 0.6, 0, Math.PI * 2)
    ctx.fill()
    return
  }
  const sq = p.squash + Math.sin(t * p.wob + p.phase) * 0.04 // the shape breathes a little
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(p.tilt)
  ctx.scale(1, sq)
  ctx.rotate(-p.tilt)

  // body: air pocket, lighter than the oil around it, with light gathering at the edge
  const g = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.1, 0, 0, r)
  g.addColorStop(0, `rgba(255, 238, 190, ${0.1 + 0.1 * lit})`)
  g.addColorStop(0.7, `rgba(240, 196, 110, ${0.12 + 0.12 * lit})`)
  g.addColorStop(1, `rgba(255, 206, 110, ${0.3 + 0.25 * lit})`)
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(0, 0, r, 0, Math.PI * 2)
  ctx.fill()
  // golden rim, stronger on the side facing the light
  const rimG = ctx.createLinearGradient(-r, -r, r, r)
  rimG.addColorStop(0, `rgba(255, 236, 170, ${p.rim * lit})`)
  rimG.addColorStop(1, `rgba(220, 150, 40, ${p.rim * 0.45})`)
  ctx.lineWidth = Math.max(0.55, r * 0.11)
  ctx.strokeStyle = rimG
  ctx.stroke()
  // thin darker ring where the oil bends light around the bubble
  ctx.lineWidth = Math.max(0.5, r * 0.07)
  ctx.strokeStyle = 'rgba(80, 40, 0, 0.4)'
  ctx.beginPath()
  ctx.arc(0, 0, r + ctx.lineWidth, 0, Math.PI * 2)
  ctx.stroke()

  // main glint: points towards the light, but each one differs in size, shape, angle and strength
  const toLight = Math.atan2(LIGHT.y - y, LIGHT.x - x) + p.glint.spin
  const gx = Math.cos(toLight) * r * p.glint.dist
  const gy = Math.sin(toLight) * r * p.glint.dist
  const gr = r * p.glint.size
  const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr * 1.6)
  glow.addColorStop(0, `rgba(255, 255, 245, ${p.glint.alpha * lit})`)
  glow.addColorStop(0.55, `rgba(255, 246, 210, ${p.glint.alpha * lit * 0.6})`)
  glow.addColorStop(1, 'rgba(255, 240, 200, 0)')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.ellipse(gx, gy, gr * 1.6, gr * 1.6 * p.glint.stretch, toLight + Math.PI / 2 + p.glint.angle * 0.3, 0, Math.PI * 2)
  ctx.fill()
  // some bubbles catch a second, smaller point of light
  if (p.second) {
    const a2 = toLight + 0.9 + p.second.spin
    ctx.fillStyle = `rgba(255, 252, 235, ${p.second.alpha * lit})`
    ctx.beginPath()
    ctx.arc(Math.cos(a2) * r * 0.55, Math.sin(a2) * r * 0.55, Math.max(0.4, r * p.second.size), 0, Math.PI * 2)
    ctx.fill()
  }
  // warm light refracted out of the far side
  const far = toLight + Math.PI
  ctx.strokeStyle = `rgba(255, 214, 120, ${p.bounce.alpha})`
  ctx.lineWidth = Math.max(0.5, r * 0.09)
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.7, far - p.bounce.span / 2 + p.bounce.start - 0.6, far + p.bounce.span / 2 + p.bounce.start - 0.6)
  ctx.stroke()
  ctx.restore()
}

// Tiny bubbles clinging to the inside of the wall, all the way round. They live in polar
// coordinates (angle + distance in from the wall), so they can creep along the edge but never
// drift into the middle.
const EDGE_COUNT = 130
const EDGE_BAND = 15 // furthest a tiny edge bubble may sit from the wall (design px)

function makeEdgeBubbles() {
  const rand = (a, b) => a + Math.random() * (b - a)
  return [...Array(EDGE_COUNT)].map((_, i) => {
    const r = rand(0.8, 2.2)
    return {
      // evenly spaced round the circle with a little jitter, so no side is left bare
      a: ((i + rand(-0.4, 0.4)) / EDGE_COUNT) * Math.PI * 2,
      // most hug the wall, a few sit a little further in
      inset: 1 + Math.random() ** 1.8 * (EDGE_BAND - 3),
      r,
      va: 0,
      vi: 0,
      drift: rand(-1, 1) * 0.00025,
      phase: rand(0, 1000),
      alpha: rand(0.55, 1),
      ring: r > 1.2 && Math.random() < 0.75, // the larger ones show as tiny rings with a highlight
    }
  })
}

function drawEdgeBubble(ctx, b, x, y) {
  const lit = clamp(1.15 - Math.hypot(x - LIGHT.x, y - LIGHT.y) / (SIZE * 0.85), 0.35, 1)
  if (!b.ring) {
    ctx.fillStyle = `rgba(255, 236, 180, ${b.alpha * lit})`
    ctx.beginPath()
    ctx.arc(x, y, b.r * 0.6, 0, Math.PI * 2)
    ctx.fill()
    return
  }
  ctx.lineWidth = 0.65
  ctx.strokeStyle = `rgba(255, 230, 160, ${b.alpha * lit})`
  ctx.beginPath()
  ctx.arc(x, y, b.r, 0, Math.PI * 2)
  ctx.stroke()
  const toLight = Math.atan2(LIGHT.y - y, LIGHT.x - x)
  ctx.fillStyle = `rgba(255, 252, 235, ${b.alpha * lit})`
  ctx.beginPath()
  ctx.arc(x + Math.cos(toLight) * b.r * 0.4, y + Math.sin(toLight) * b.r * 0.4, Math.max(0.3, b.r * 0.3), 0, Math.PI * 2)
  ctx.fill()
}

function InnerWater({ stir }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const particles = makeParticles()
    const edge = makeEdgeBubbles()
    const caustics = makeCaustics()
    const c = SIZE / 2
    const R = c - 7 // keep inside the rim
    let raf = 0
    let running = false
    let t = 0

    const resize = () => {
      const zoom = canvas.currentCSSZoom || 1
      const scale = (window.devicePixelRatio || 1) * zoom
      canvas.width = Math.round(SIZE * scale)
      canvas.height = Math.round(SIZE * scale)
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
    }

    const draw = () => {
      ctx.clearRect(0, 0, SIZE, SIZE)
      ctx.save()
      ctx.beginPath()
      ctx.arc(c, c, R, 0, Math.PI * 2)
      ctx.clip()
      ctx.globalCompositeOperation = 'lighter'
      caustics.forEach((k) => drawCaustic(ctx, k, t))
      ctx.globalCompositeOperation = 'source-over'
      for (const b of edge) {
        const d = R - b.r - 1 - b.inset
        drawEdgeBubble(ctx, b, c + Math.cos(b.a) * d, c + Math.sin(b.a) * d)
      }
      particles.forEach((p) => drawParticle(ctx, p, t))
      ctx.restore()
    }

    const step = () => {
      t += 1
      const s = stir.current
      s.vx *= 0.85 // cursor "energy" fades between moves
      s.vy *= 0.85
      // the whole bubble being dragged sloshes the water the other way
      const slosh = s.shift || 0
      s.shift = 0

      for (const p of particles) {
        const heavy = 1 / (0.6 + p.r * 0.12) // small ones react more
        // slow, organic drift (a simple flow field)
        p.vx += Math.sin(p.y * 0.045 + t * 0.006 + p.phase) * 0.006 * heavy
        p.vy += Math.cos(p.x * 0.045 - t * 0.005 + p.phase) * 0.006 * heavy - 0.0004 * heavy // very slight buoyancy, so they stay spread around
        p.vx -= slosh * 0.22 * heavy

        // stirring: push away from the cursor and drag along with its motion
        if (s.inside) {
          const dx = p.x - s.x
          const dy = p.y - s.y
          const dist = Math.hypot(dx, dy) || 1
          const reach = 70
          if (dist < reach) {
            const f = (1 - dist / reach) ** 2
            p.vx += (dx / dist) * f * 0.32 + s.vx * f * 0.06
            p.vy += (dy / dist) * f * 0.32 + s.vy * f * 0.06
            // a little swirl around the cursor
            p.vx += (-dy / dist) * f * 0.1
            p.vy += (dx / dist) * f * 0.1
          }
        }

        // thick oil: heavy drag and a low speed limit, so everything moves slowly and settles
        p.vx *= 0.9
        p.vy *= 0.9
        const sp = Math.hypot(p.vx, p.vy)
        if (sp > 1.8) {
          p.vx *= 1.8 / sp
          p.vy *= 1.8 / sp
        }
        p.x += p.vx
        p.y += p.vy

        // stay inside the bubble: slide softly along the wall
        const ox = p.x - c
        const oy = p.y - c
        const od = Math.hypot(ox, oy) || 1
        const lim = R - p.r - 2
        if (od > lim) {
          const nx = ox / od
          const ny = oy / od
          p.x = c + nx * lim
          p.y = c + ny * lim
          const vn = p.vx * nx + p.vy * ny
          if (vn > 0) {
            p.vx -= 1.4 * vn * nx
            p.vy -= 1.4 * vn * ny
          }
        }
      }

      // edge bubbles: creep slowly along the wall, wobble a little in and out, never leave the band
      for (const b of edge) {
        b.va += b.drift + Math.sin(t * 0.004 + b.phase) * 0.00004 - (slosh * 0.0008)
        b.vi += Math.sin(t * 0.006 + b.phase * 1.3) * 0.004
        if (s.inside) {
          const d = R - b.r - 1 - b.inset
          const bx = c + Math.cos(b.a) * d
          const by = c + Math.sin(b.a) * d
          const dist = Math.hypot(bx - s.x, by - s.y) || 1
          if (dist < 45) {
            const f = (1 - dist / 45) ** 2
            // nudge along the wall (tangent) with the cursor's motion
            const tx = -Math.sin(b.a)
            const ty = Math.cos(b.a)
            b.va += ((s.vx * tx + s.vy * ty) * 0.004 + Math.sign((bx - s.x) * tx + (by - s.y) * ty) * 0.004) * f
          }
        }
        b.va *= 0.9
        b.vi *= 0.9
        b.a += b.va
        b.inset = clamp(b.inset + b.vi, 1, EDGE_BAND)
      }
      draw()
      raf = requestAnimationFrame(step)
    }

    const start = () => {
      if (running || reducedMotion()) return
      running = true
      raf = requestAnimationFrame(step)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    resize()
    draw()
    // only animate while on screen
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
    io.observe(canvas)
    window.addEventListener('resize', resize)
    return () => {
      stop()
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [stir])

  return <canvas className="bubble__water" ref={canvasRef} />
}

// ---------------------------------------------------------------------------
// The pop left behind on the previous step: the skin snaps outward and a fine spray fades

const SPRAY = [...Array(12)].map((_, i) => ({
  angle: (i / 12) * 360 + (i % 2 ? 9 : -6),
  dist: 14 + ((i * 7) % 12),
  size: 2 + ((i * 5) % 3),
}))

function Pop({ x }) {
  return (
    <span className="bubble-pop" style={{ transform: `translate(${x}px, 0px)` }} aria-hidden>
      <span className="bubble-pop__skin" />
      {SPRAY.map((d, i) => (
        <span
          key={i}
          className="bubble-pop__drop"
          style={{ '--a': `${d.angle}deg`, '--d': `${d.dist}px`, '--s': `${d.size}px` }}
        />
      ))}
    </span>
  )
}

// ---------------------------------------------------------------------------

export default function Process() {
  const [active, setActive] = useState(0)
  const [hovering, setHovering] = useState(false)
  const [formId, setFormId] = useState(0)
  const [pop, setPop] = useState(null)
  const [cursor, setCursor] = useState('default')
  const activeRef = useRef(0)
  const rowRef = useRef(null)
  const bubbleRef = useRef(null)
  const bubbleX = useRef(0)
  const drag = useRef(null)
  const stir = useRef({ inside: false, x: 0, y: 0, vx: 0, vy: 0, shift: 0 })
  const popTimer = useRef(0)
  const popCount = useRef(0)
  const justPressed = useRef(false) // ignore the click that ends a press on the bubble

  const place = (x, animate) => {
    const el = bubbleRef.current
    if (!el) return
    bubbleX.current = x
    el.style.transition = animate && !reducedMotion() ? 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)' : 'none'
    el.style.transform = `translate(${x}px, 0px)`
  }

  // pop here, form there
  const goTo = (i) => {
    const from = activeRef.current
    if (i === from) return
    activeRef.current = i
    setActive(i)
    if (!reducedMotion()) {
      const id = ++popCount.current
      setPop({ x: bubbleX.current, id })
      window.clearTimeout(popTimer.current)
      popTimer.current = window.setTimeout(() => setPop(null), POP_MS + 100)
      setFormId(id)
    }
    place(i * GAP, false)
  }

  useEffect(() => {
    place(0, false)
    return () => window.clearTimeout(popTimer.current)
  }, [])

  // auto-advance every 5s; paused while the mouse is over the row
  useEffect(() => {
    if (hovering) return
    const t = window.setTimeout(() => goTo((activeRef.current + 1) % STEPS.length), HOLD_MS)
    return () => window.clearTimeout(t)
  }, [active, hovering]) // eslint-disable-line react-hooks/exhaustive-deps

  // pointer in the row's own (unzoomed) px
  const local = (e) => {
    const r = rowRef.current.getBoundingClientRect()
    const k = r.width / (MAX_X + SIZE)
    return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]
  }
  const overBubble = (x, y) => Math.hypot(x - (bubbleX.current + SIZE / 2), y - SIZE / 2) < SIZE / 2

  const onEnter = (e) => {
    if (e.pointerType === 'mouse') setHovering(true)
  }

  const onMove = (e) => {
    const [x, y] = local(e)
    const d = drag.current
    if (d) {
      if (Math.abs(x - d.startX) > 3) d.moved = true
      const nx = clamp(x - d.offset, 0, MAX_X)
      stir.current.shift = nx - bubbleX.current // water sloshes against the move
      place(nx, false)
      const nearest = Math.round(nx / GAP)
      if (nearest !== activeRef.current) {
        activeRef.current = nearest
        setActive(nearest)
      }
      return
    }
    const s = stir.current
    const inside = overBubble(x, y)
    const bx = x - bubbleX.current
    if (inside && s.inside) {
      s.vx = bx - s.x
      s.vy = y - s.y
    }
    s.inside = inside
    s.x = bx
    s.y = y
    setCursor(inside ? 'grab' : 'default')
  }

  const onDown = (e) => {
    if (e.button > 0) return
    const [x, y] = local(e)
    if (!overBubble(x, y)) return
    e.preventDefault()
    rowRef.current.setPointerCapture(e.pointerId)
    drag.current = { offset: x - bubbleX.current, startX: x, moved: false }
    justPressed.current = true
    stir.current.inside = false
    setCursor('grabbing')
  }

  const onUp = (e) => {
    const d = drag.current
    if (!d) return
    drag.current = null
    if (rowRef.current.hasPointerCapture(e.pointerId)) rowRef.current.releasePointerCapture(e.pointerId)
    // stay on the step it was dropped on
    const nearest = Math.round(bubbleX.current / GAP)
    activeRef.current = nearest
    setActive(nearest)
    place(nearest * GAP, true)
    setCursor('grab')
    window.setTimeout(() => (justPressed.current = false), 0)
  }

  const onLeave = (e) => {
    stir.current.inside = false
    if (drag.current) return // still dragging (pointer captured)
    setCursor('default')
    if (e.pointerType === 'mouse') setHovering(false)
  }

  const onStepClick = (i) => {
    // a press on the bubble (drag or not) isn't a step selection
    if (drag.current || justPressed.current) return
    goTo(i)
  }

  return (
    <>
      <section className="process" aria-labelledby="process-title">
        <h2 id="process-title" className="process__title">
          My Work Process
        </h2>
        <div className="process__scroll">
          <div
            className="process__steps"
            ref={rowRef}
            style={{ cursor }}
            onPointerEnter={onEnter}
            onPointerMove={onMove}
            onPointerDown={onDown}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onPointerLeave={onLeave}
          >
            {pop && <Pop key={pop.id} x={pop.x} />}

            <span className="bubble" ref={bubbleRef} aria-hidden>
              <span className="bubble__form" key={formId}>
                <span className="bubble__body">
                  <InnerWater stir={stir} />
                  <span className="bubble__arc" />
                  <span className="bubble__arc bubble__arc--low" />
                  <span className="bubble__glint" />
                  <span className="bubble__glint bubble__glint--small" />
                </span>
              </span>
            </span>

            <ol className="process__list">
              {STEPS.map((step, i) => (
                <li
                  key={step.label}
                  className={`process__step${i === active ? ' is-active' : ''}`}
                  style={{ left: i * GAP }}
                  aria-current={i === active ? 'step' : undefined}
                  onClick={() => onStepClick(i)}
                >
                  <span className="process__label">{step.label}</span>
                  {step.sub && <span className="process__sub">{step.sub}</span>}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <p className="process__text">
          I’m a designer with 10+ years of experience, but honestly—I do this because I love it. I enjoy playing with
          ideas, pixels, and problems, and somehow turning all that fun into clean.
        </p>
      </section>
      <h2 className="values">My Values Define Who I am and Guide my Work</h2>
    </>
  )
}
