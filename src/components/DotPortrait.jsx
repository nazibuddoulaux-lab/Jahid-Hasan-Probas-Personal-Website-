import { useEffect, useRef } from 'react'
import { photoToDots } from '../dots.js'

const CELL = 2 // px: size of one dot. Smaller shows more detail
const GATHER = 1500 // ms one dot takes to fly into place
const SPREAD = 1100 // ms between the first dot leaving and the last
const REACH = 0.15 // size of the hole the mouse makes, as a share of the portrait's width
const STIFFNESS = 0.028 // how hard dots are pulled back. Lower feels heavier
const DAMPING = 0.86 // how long dots keep moving. Closer to 1 is longer

const easeInOut = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2)
const easeOut = (p) => 1 - (1 - p) ** 4

// A portrait made of dots. They start scattered around, gather when it scrolls into view, and make way for the mouse.
// className places the portrait; .dot-portrait in styles.css is the larger canvas the dots can move on.
export default function DotPortrait({ src, alt, className }) {
  const canvasRef = useRef(null)
  const boxRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const box = boxRef.current
    const ctx = canvas.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const image = new Image()
    const mouse = { x: 0, y: 0, on: false }
    let dots = null // home, start and current position, speed, and a little randomness for each dot
    let count = 0
    let origin = { x: 0, y: 0, w: 0, h: 0 }
    let size = ''
    let phase = 'waiting' // waiting → gathering → ready
    let visible = false
    let started = 0
    let last = 0
    let frame = 0
    let repaintUntil = 0

    function build() {
      if (!image.naturalWidth || !canvas.clientWidth) return
      const a = canvas.getBoundingClientRect()
      const b = box.getBoundingClientRect()
      const key = [a.width, a.height, b.left - a.left, b.top - a.top, b.width, b.height].map(Math.round).join()
      if (key === size) return
      size = key
      const ratio = Math.min(devicePixelRatio || 1, 2)
      canvas.width = Math.round(a.width * ratio)
      canvas.height = Math.round(a.height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      origin = { x: Math.round(b.left - a.left), y: Math.round(b.bottom - a.top) - Math.floor(b.height / CELL) * CELL, w: b.width, h: b.height }
      const cells = photoToDots(image, Math.floor(b.width / CELL), Math.floor(b.height / CELL))
      count = cells.length / 2
      dots = { hx: new Float32Array(count), hy: new Float32Array(count), sx: new Float32Array(count), sy: new Float32Array(count), x: new Float32Array(count), y: new Float32Array(count), vx: new Float32Array(count), vy: new Float32Array(count), r: new Float32Array(count) }
      for (let i = 0; i < count; i++) {
        dots.hx[i] = dots.x[i] = origin.x + cells[i * 2] * CELL
        dots.hy[i] = dots.y[i] = origin.y + cells[i * 2 + 1] * CELL
        // Most dots start near the portrait, some far across the footer
        const far = Math.random() ** 2
        const angle = Math.random() * Math.PI * 2
        dots.sx[i] = dots.hx[i] + Math.cos(angle) * (60 + far * a.width * 0.7)
        dots.sy[i] = dots.hy[i] + Math.sin(angle) * (60 + far * a.height * 0.7)
        dots.r[i] = Math.random()
      }
      wake()
    }

    function paint(opacity) {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)
      ctx.fillStyle = getComputedStyle(box).color
      for (let i = 0; i < count; i++) {
        if (opacity) {
          const alpha = opacity(i)
          if (alpha <= 0) continue
          ctx.globalAlpha = alpha
        }
        ctx.fillRect(dots.x[i], dots.y[i], CELL, CELL)
      }
      ctx.globalAlpha = 1
    }

    function gather(now) {
      started ||= now
      const time = now - started
      const progress = (i) => Math.min(1, Math.max(0, (time - dots.r[i] * SPREAD) / GATHER))
      for (let i = 0; i < count; i++) {
        const p = progress(i)
        // Different easing for x and y bends the path
        dots.x[i] = dots.sx[i] + (dots.hx[i] - dots.sx[i]) * easeInOut(p)
        dots.y[i] = dots.sy[i] + (dots.hy[i] - dots.sy[i]) * easeOut(p)
      }
      paint((i) => Math.min(1, progress(i) * 5))
      if (time >= SPREAD + GATHER) phase = 'ready'
      return true
    }

    // One 60th of a second of movement. Returns whether anything is still moving.
    function step() {
      const reach = origin.w * REACH
      let moving = false
      for (let i = 0; i < count; i++) {
        let tx = dots.hx[i]
        let ty = dots.hy[i]
        if (mouse.on) {
          const dx = tx - mouse.x
          const dy = ty - mouse.y
          const d = Math.hypot(dx, dy) || 0.01
          const edge = reach * (1.25 + dots.r[i] * 0.35)
          if (d < edge) { // move out to a loose ring around the mouse
            const to = reach + (d / edge) * (edge - reach)
            tx = mouse.x + (dx / d) * to
            ty = mouse.y + (dy / d) * to
          }
        }
        const pull = STIFFNESS * (0.7 + dots.r[i] * 0.6)
        dots.vx[i] = (dots.vx[i] + (tx - dots.x[i]) * pull) * DAMPING
        dots.vy[i] = (dots.vy[i] + (ty - dots.y[i]) * pull) * DAMPING
        dots.x[i] += dots.vx[i]
        dots.y[i] += dots.vy[i]
        if (Math.abs(dots.vx[i]) + Math.abs(dots.vy[i]) + Math.abs(tx - dots.x[i]) + Math.abs(ty - dots.y[i]) > 0.15) moving = true
        else {
          dots.x[i] = tx
          dots.y[i] = ty
          dots.vx[i] = dots.vy[i] = 0
        }
      }
      return moving
    }

    function tick(now) {
      let more
      if (phase === 'gathering') more = gather(now)
      else {
        more = false
        if (!still.matches) {
          const steps = Math.min(3, Math.max(1, Math.round((now - last) / (1000 / 60))))
          for (let i = 0; i < steps; i++) more = step()
        }
        paint()
      }
      last = now
      frame = more || now < repaintUntil ? requestAnimationFrame(tick) : 0
    }
    function wake() {
      if (!dots || frame || !visible || phase === 'waiting') return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    // Load the photo as the footer comes near; gather once a good part of the portrait is on screen
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      near.disconnect()
      image.onload = build
      image.src = src
    }, { rootMargin: '800px 0px' })
    near.observe(box)
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (entry.intersectionRatio >= 0.35 && phase === 'waiting') phase = still.matches ? 'ready' : 'gathering'
      wake()
    }, { threshold: [0, 0.35] })
    seen.observe(box)
    const resize = new ResizeObserver(build)
    resize.observe(canvas)
    const theme = new MutationObserver(() => {
      repaintUntil = performance.now() + 900
      wake()
    })
    theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })

    const move = (e) => {
      if (phase !== 'ready' || !visible) return
      const a = canvas.getBoundingClientRect()
      const x = e.clientX - a.left
      const y = e.clientY - a.top
      const on = x > origin.x && x < origin.x + origin.w && y > origin.y && y < origin.y + origin.h
      if (!on && !mouse.on) return
      Object.assign(mouse, { x, y, on })
      wake()
    }
    const leave = () => {
      mouse.on = false
      wake()
    }
    const release = (e) => { if (e.pointerType !== 'mouse') leave() }
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerdown', move, { passive: true })
    addEventListener('pointerup', release)
    addEventListener('pointercancel', release)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      image.onload = null
      near.disconnect()
      seen.disconnect()
      resize.disconnect()
      theme.disconnect()
      removeEventListener('pointermove', move)
      removeEventListener('pointerdown', move)
      removeEventListener('pointerup', release)
      removeEventListener('pointercancel', release)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [src])

  return (
    <>
      <div ref={boxRef} className={className} role="img" aria-label={alt} />
      <canvas ref={canvasRef} className="dot-portrait" aria-hidden="true" />
    </>
  )
}
