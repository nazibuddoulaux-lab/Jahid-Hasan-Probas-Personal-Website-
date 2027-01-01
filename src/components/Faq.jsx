import { useState } from 'react'
import RevealText from './RevealText.jsx'

// items: [{ q: question, a: [paragraphs] }]
export default function Faq({ id = 'faq', heading, items }) {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq container" id={id}>
      <RevealText className="display">{heading}</RevealText>
      <div className="faq__list reveal reveal--block">
        {items.map((f, i) => {
          const isOpen = open === i
          return (
            <div className={`faq__item${isOpen ? ' is-open' : ''}`} key={i}>
              <h3>
                <button
                  type="button"
                  id={`${id}-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${id}-a-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  {f.q}
                  <span className="faq__icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="faq__panel" id={`${id}-a-${i}`} role="region" aria-labelledby={`${id}-q-${i}`}>
                <div className="faq__clip">
                  <div className="faq__answer">
                    {f.a.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
