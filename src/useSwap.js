import { useLayoutEffect, useRef } from 'react'

const TOTAL = 4500 // ms for one change; the text and the picture start and finish together
const ERASE = 1000 // ms of that spent deleting the old text. The rest types the new one
const FADE = 320 // ms for one square to blank out or come back (also in styles.css, .feature__square)
export const GRID = 6 // squares across and down

const shuffled = (n) => {
  const list = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}

// Changes the testimonial. The text is deleted and typed like a typewriter, while the picture is replaced square by
// square: each square blanks out, waits, and comes back showing the next person. Can be redirected halfway.
export function useSwap({ card, active, onDone }) {
  const show = useRef(null)
  const done = useRef(onDone)
  done.current = onDone

  useLayoutEffect(() => {
    const el = card.current
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const quotes = [...el.querySelectorAll('.feature__quote')].map((quote) => {
      const parts = [...quote.querySelectorAll('.typed')].map((typed) => {
        const text = typed.textContent + typed.nextSibling.textContent
        return { typed, rest: typed.nextSibling, text }
      })
      return { quote, parts, length: parts.reduce((sum, p) => sum + p.text.length, 0) }
    })
    const pictures = [...el.querySelectorAll('.feature__picture')]
    const squares = [...el.querySelectorAll('.feature__square')]
    const owner = squares.map(() => active) // whose picture each square is showing
    let current = active // whose text is showing
    let count = quotes[active].length // how many of its letters
    let frame = 0

    // Untyped letters stay in place but invisible, so lines never jump while typing
    const write = (n, typing) => {
      count = Math.round(n)
      let left = count
      let caret = null
      quotes[current].parts.forEach(({ typed, rest, text }) => {
        const letters = Math.min(left, text.length)
        left -= letters
        if (typed.textContent.length !== letters) {
          typed.textContent = text.slice(0, letters)
          rest.textContent = text.slice(letters)
        }
        if (letters || !caret) caret = typed
      })
      quotes[current].parts.forEach(({ typed }) => typed.classList.toggle('is-typing', typing && typed === caret))
    }
    const turnTo = (i) => {
      current = i
      quotes.forEach(({ quote }, k) => { quote.style.visibility = k === i ? 'visible' : 'hidden' })
    }
    const paint = () => {
      const size = 100 / GRID
      pictures.forEach((picture, i) => {
        const mine = owner.flatMap((o, s) => (o === i ? [s] : []))
        picture.style.visibility = mine.length ? 'visible' : 'hidden'
        // One outline that visits every square this picture has, returning to the corner in between
        picture.style.clipPath = mine.length === owner.length ? 'none' : `polygon(${['0 0', ...mine.flatMap((s) => {
          const x = (s % GRID) * size
          const y = Math.floor(s / GRID) * size
          const [r, b] = [x + size, y + size]
          return [`${x}% ${y}%`, `${r}% ${y}%`, `${r}% ${b}%`, `${x}% ${b}%`, `${x}% ${y}%`, '0 0']
        })].join(',')})`
      })
    }

    const go = (target) => {
      cancelAnimationFrame(frame)
      if (still.matches) {
        write(quotes[current].length, false)
        turnTo(target)
        write(quotes[target].length, false)
        owner.fill(target)
        paint()
        done.current()
        return
      }
      const from = count
      const erase = current === target ? 0 : ERASE * (count / quotes[current].length)
      const order = shuffled(squares.length)
      const plan = squares.flatMap((square, s) => {
        if (owner[s] === target) {
          square.classList.remove('is-blank')
          return []
        }
        const wait = 700 + Math.random() * 500
        const off = (order[s] / (squares.length - 1)) * (TOTAL - 1200 - FADE)
        return [{ square, s, off, on: off + wait, step: 0 }]
      })
      const start = performance.now()

      const tick = (now) => {
        const t = Math.max(now - start, 0)
        if (current !== target) {
          if (t < erase) write(from * (1 - t / erase), true)
          else {
            write(0, false)
            turnTo(target)
          }
        }
        if (current === target) {
          const begin = erase ? 0 : from
          const length = quotes[target].length
          write(begin + (length - begin) * Math.min((t - erase) / (TOTAL - erase), 1), t < TOTAL)
        }

        let moved = false
        plan.forEach((p) => {
          if (p.step === 0 && t >= p.off) {
            p.square.classList.add('is-blank')
            p.step = 1
          }
          if (p.step === 1 && t >= p.on) { // fully blank by now, so the picture underneath can change unseen
            owner[p.s] = target
            p.square.classList.remove('is-blank')
            p.step = 2
            moved = true
          }
        })
        if (moved) paint()

        if (t < TOTAL) frame = requestAnimationFrame(tick)
        else done.current()
      }
      frame = requestAnimationFrame(tick)
    }

    turnTo(active)
    paint()
    show.current = go
    return () => {
      cancelAnimationFrame(frame)
      write(quotes[current].length, false)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return show
}
