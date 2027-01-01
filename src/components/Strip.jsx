import { useEffect, useRef } from 'react'
import { useDrift } from '../useDrift.js'
import { useGlide } from '../useGlide.js'

// One project card, linking to the project's details page. The picture sits in its own layer, so it can zoom on hover
// without moving the text. All cards in a row lead to the same page, so the Tab key stops only at the one that says so.
function Shot({ card, project }) {
  return (
    <a
      className={`shot shot--${card.id}${card.wide ? ' shot--wide' : ''}`}
      href={`#case/${project.id}`}
      {...(card.opensCase ? { 'aria-label': `See the full ${project.title} case study` } : { tabIndex: -1 })}
    >
      <span className="shot__art">
        <img src={`/assets/work/${card.image}`} alt={card.alt} draggable="false" loading="lazy" />
        {card.logo && <img className="shot__logo" src={`/assets/work/${card.logo}`} alt="" draggable="false" />}
      </span>
      {card.text && <span className="shot__text">{card.text}</span>}
    </a>
  )
}

// A sideways-scrolling row: trackpad, touch, arrow keys (when focused), or drag with the mouse (see useGlide.js).
// It also moves slightly left as the page scrolls down (see useDrift.js).
export default function Strip({ project }) {
  const row = useRef(null)
  useGlide(row, useDrift(row))

  // Lazy images past the right edge would only start loading once swiped to, so load the whole row as it comes near.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      row.current.querySelectorAll('img').forEach((img) => { img.loading = 'eager' })
    }, { rootMargin: '800px 0px' })
    observer.observe(row.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={row}
      className="strip reveal reveal--block"
      role="region"
      aria-label={`${project.title} images`}
      tabIndex={0}
    >
      <div className="strip__track">
        {project.cards.map((card) => (
          <Shot key={card.id} card={card} project={project} />
        ))}
      </div>
    </div>
  )
}
