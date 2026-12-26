import { useRef } from 'react'
import Link from './Link.jsx'

// One project card. The picture sits in its own layer, so it can zoom on hover without moving the text.
function Shot({ card, caseStudy }) {
  const Tag = card.opensCase ? Link : 'div'
  return (
    <Tag
      className={`shot shot--${card.id}${card.wide ? ' shot--wide' : ''}`}
      {...(card.opensCase && { href: caseStudy })}
    >
      <span className="shot__art">
        <img src={`/assets/work/${card.image}`} alt={card.alt} draggable="false" loading="lazy" />
        {card.logo && <img className="shot__logo" src={`/assets/work/${card.logo}`} alt="" draggable="false" />}
      </span>
      {card.text && <span className="shot__text">{card.text}</span>}
    </Tag>
  )
}

// A sideways-scrolling row: trackpad, touch, arrow keys (when focused), or drag with the mouse.
export default function Strip({ project }) {
  const drag = useRef(null)

  const start = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return // touch and trackpad already scroll natively
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false }
  }
  const move = (e) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true
      e.currentTarget.setPointerCapture(e.pointerId)
      e.currentTarget.dataset.dragging = ''
    }
    if (d.moved) e.currentTarget.scrollLeft = d.left - dx
  }
  const end = (e) => {
    delete e.currentTarget.dataset.dragging
    setTimeout(() => { drag.current = null }) // after the click event, so a drag never opens a link
  }
  const click = (e) => {
    if (drag.current?.moved) e.preventDefault()
  }

  return (
    <div
      className="strip reveal reveal--block"
      role="region"
      aria-label={`${project.title} images`}
      tabIndex={0}
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      onClickCapture={click}
    >
      <div className="strip__track">
        {project.cards.map((card) => (
          <Shot key={card.id} card={card} caseStudy={project.caseStudy} />
        ))}
      </div>
    </div>
  )
}
