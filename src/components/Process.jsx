import { Fragment, useEffect, useRef } from 'react'
import RevealText from './RevealText.jsx'
import { processSteps } from '../data.js'

const STEP_GAP = 170 // ms between one step starting to move and the next

// Plays the steps one after another as they scroll into view, however many appear at once.
function useStaircase(board) {
  useEffect(() => {
    const timers = []
    let next = 0
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        observer.unobserve(target)
        const isStep = target.matches('li')
        const now = performance.now()
        const start = isStep ? Math.max(now, next) : now
        if (isStep) next = start + STEP_GAP
        timers.push(setTimeout(() => target.classList.add('is-in'), start - now))
      })
    }, { rootMargin: '0px 0px -12% 0px' })
    board.current.querySelectorAll('.process__guides, li').forEach((el) => observer.observe(el))
    return () => {
      observer.disconnect()
      timers.forEach(clearTimeout)
    }
  }, [board])
}

// The steps run down a staircase, one column to the right each time. Past the middle, the text moves to the left of its step.
export default function Process() {
  const board = useRef(null)
  useStaircase(board)
  return (
    <section className="process container" id="process">
      <RevealText className="display process__heading">My Work Process</RevealText>
      <div className="process__board" ref={board} style={{ '--moves': processSteps.length - 1 }}>
        <div className="process__guides" aria-hidden="true">
          {/* One line at each step's right edge, and one at the next step's left edge */}
          {processSteps.slice(1).map((step, i) => (
            <Fragment key={step.name}>
              <span className="process__guide--next" style={{ '--i': i + 1 }} />
              <span style={{ '--i': i }} />
            </Fragment>
          ))}
        </div>
        <ol>
          {processSteps.map(({ name, text, highlight }, i) => (
            <li
              className={`process__step${i > 3 ? ' process__step--flip' : ''}${highlight ? ' process__step--highlight' : ''}`}
              key={name}
              style={{ '--column': i > 3 ? 6 - i : i }}
            >
              <h3><span>{String(i + 1).padStart(2, '0')}</span>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
