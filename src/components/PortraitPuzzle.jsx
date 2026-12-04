import { useRef, useState } from 'react'

// Portrait puzzle (Figma 1393:5386).
// The green area is a 6×6 block of grid cells: x 360–1080, y 134–854 in the hero.
// Each 120px cell shows its own slice of the portrait. "Shuffle" scrambles them; pieces can
// then be dragged and swapped. The cell under the 10+ counter is fixed and never moves.
export const AREA = { left: 360, top: 134 }
const CELL = 120
const N = 6
const COUNT = N * N
const FIXED = 2 * N + 0 // col 0, row 2 → the 10+ tile at (360, 374)

// portrait box in hero px (Figma image 237: x 383, y 157, 695 × 868)
const ART = { left: 383 - AREA.left, top: 157 - AREA.top, width: 695, height: 868 }

const HOME = Array.from({ length: COUNT }, (_, i) => i)
const isSolved = (slots) => slots.every((p, i) => p === i)
const xy = (slot) => [(slot % N) * CELL, Math.floor(slot / N) * CELL]

function shuffled() {
  const movable = HOME.filter((i) => i !== FIXED)
  let order
  do {
    order = [...movable]
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[order[i], order[j]] = [order[j], order[i]]
    }
    // keep reshuffling until at most a couple of pieces are still in place
  } while (order.filter((p, i) => p === movable[i]).length > 2)
  const slots = [...HOME]
  movable.forEach((slot, i) => (slots[slot] = order[i]))
  return slots
}

export default function PortraitPuzzle() {
  // slots[s] = id of the piece currently sitting in slot s
  const [slots, setSlots] = useState(HOME)
  const [active, setActive] = useState(false) // true once shuffled, until solved / reloaded
  const [dragId, setDragId] = useState(null)
  const [target, setTarget] = useState(null) // slot highlighted under the dragged piece
  const [stagger, setStagger] = useState(false)
  const boardRef = useRef(null)
  const drag = useRef(null)

  const posOf = (id) => xy(slots.indexOf(id))

  const reorder = (next) => {
    setStagger(true) // pieces fly in with a small random delay each
    setSlots(next)
    window.setTimeout(() => setStagger(false), 900)
  }

  const shuffle = () => {
    reorder(shuffled())
    setActive(true)
  }

  const reload = () => {
    reorder(HOME)
    setActive(false)
  }

  // ---- drag & drop ----
  const slotAt = (x, y) => {
    const col = Math.min(N - 1, Math.max(0, Math.round(x / CELL)))
    const row = Math.min(N - 1, Math.max(0, Math.round(y / CELL)))
    return row * N + col
  }

  const onPointerDown = (e, id) => {
    if (!active || id === FIXED || e.button > 0) return
    e.preventDefault()
    const el = e.currentTarget
    el.setPointerCapture(e.pointerId)
    // page zoom: screen px → hero px
    const scale = boardRef.current.getBoundingClientRect().width / (N * CELL)
    const [x, y] = posOf(id)
    drag.current = { id, el, scale, startX: e.clientX, startY: e.clientY, x, y, curX: x, curY: y }
    setDragId(id)
  }

  const onPointerMove = (e) => {
    const d = drag.current
    if (!d) return
    const max = (N - 1) * CELL // keep the whole piece inside the green area
    d.curX = Math.min(max, Math.max(0, d.x + (e.clientX - d.startX) / d.scale))
    d.curY = Math.min(max, Math.max(0, d.y + (e.clientY - d.startY) / d.scale))
    d.el.style.transform = `translate(${d.curX}px, ${d.curY}px)`
    const over = slotAt(d.curX, d.curY)
    setTarget((t) => (t === over ? t : over))
  }

  const endDrag = () => {
    const d = drag.current
    if (!d) return
    drag.current = null
    const from = slots.indexOf(d.id)
    const to = slotAt(d.curX, d.curY)
    const next = [...slots]
    if (to !== FIXED && to !== from) {
      ;[next[from], next[to]] = [next[to], next[from]]
    }
    // glide the dropped piece into its final slot
    const [fx, fy] = xy(next.indexOf(d.id))
    d.el.style.transform = `translate(${fx}px, ${fy}px)`
    setDragId(null)
    setTarget(null)
    setSlots(next)
    if (isSolved(next)) setActive(false)
  }


  return (
    <>
      <div
        ref={boardRef}
        className={`puzzle${active ? ' is-active' : ''}${dragId !== null ? ' is-dragging' : ''}${stagger ? ' is-stagger' : ''}`}
        style={{ left: AREA.left, top: AREA.top }}
        aria-hidden
      >
        {target !== null && target !== FIXED && (
          <span className="puzzle__target" style={{ transform: `translate(${xy(target)[0]}px, ${xy(target)[1]}px)` }} />
        )}
        {HOME.map((id) => {
          const [x, y] = posOf(id)
          const [hx, hy] = xy(id) // where this slice lives in the full image
          return (
            <div
              key={id}
              className={`puzzle__piece${id === FIXED ? ' is-fixed' : ''}${dragId === id ? ' is-lifted' : ''}`}
              style={{ transform: `translate(${x}px, ${y}px)`, transitionDelay: stagger ? `${(id * 37) % 260}ms` : '0ms' }}
              onPointerDown={(e) => onPointerDown(e, id)}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
            >
              <div className="puzzle__inner">
                <div
                  className="puzzle__art"
                  style={{ left: ART.left - hx, top: ART.top - hy, width: ART.width, height: ART.height }}
                >
                  <img src="/assets/hero-portrait.png" alt="" draggable={false} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Shuffle ↔ Reload button in the top-right solid square (1080, 134) */}
      <button
        type="button"
        className={`hero__puzzle-btn${active ? ' is-reload' : ''}`}
        onClick={active ? reload : shuffle}
        aria-label={active ? 'Reset the portrait puzzle' : 'Shuffle the portrait into a puzzle'}
        title={active ? 'Reload' : 'Shuffle'}
      >
        <img className="hero__puzzle-icon hero__puzzle-icon--shuffle" src="/assets/icon-shuffle.svg" alt="" />
        <img className="hero__puzzle-icon hero__puzzle-icon--reload" src="/assets/icon-reload.svg" alt="" />
      </button>
    </>
  )
}
