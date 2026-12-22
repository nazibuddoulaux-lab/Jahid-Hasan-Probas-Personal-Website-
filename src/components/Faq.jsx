import { useState } from 'react'
import RevealText from './RevealText.jsx'
import { faqs } from '../data.js'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq container" id="faq">
      <RevealText className="display">Kind words from the people I’ve built products with.</RevealText>
      <div className="faq__list reveal reveal--block">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <div className={`faq__item${isOpen ? ' is-open' : ''}`} key={i}>
              <h3>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  {f.q}
                  <span className="faq__icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="faq__panel" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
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
