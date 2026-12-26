import { useRef, useState } from 'react'
import RevealText from './RevealText.jsx'
import { testimonials } from '../data.js'

const LAST = testimonials.length - 1

export default function Testimonials() {
  const [active, setActive] = useState(() => Math.max(0, testimonials.findIndex((t) => t.first)))
  const touchX = useRef(null)

  const swipe = (e) => {
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 50) setActive((i) => Math.min(LAST, Math.max(0, i - Math.sign(dx))))
  }

  return (
    <section className="testimonials container" id="testimonials">
      <RevealText className="display testimonials__heading">
        {'Kind words from the people\nI’ve built products with.'}
      </RevealText>
      <div
        className="feature reveal reveal--block"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
        onTouchEnd={swipe}
      >
        {testimonials.map((t, i) => (
          <figure className={`feature__slide${i === active ? ' is-active' : ''}`} key={t.name} aria-hidden={i !== active}>
            <div className="feature__body">
              <blockquote>{t.text}</blockquote>
              <figcaption>
                <p className="feature__name">{t.name}</p>
                <p className="feature__role">{t.role}</p>
              </figcaption>
            </div>
            {t.image && (
              <div className="feature__media">
                <img src={t.image} alt={t.name} loading="lazy" />
              </div>
            )}
          </figure>
        ))}
      </div>
      <div className="dots" role="group" aria-label="Choose a testimonial">
        {testimonials.map((t, i) => (
          <button
            type="button"
            className="dots__dot"
            key={t.name}
            aria-label={`Testimonial from ${t.name}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  )
}
