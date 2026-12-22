import RevealText from './RevealText.jsx'
import { featuredQuote, quotes } from '../data.js'

function Avatar() {
  return (
    <span className="avatar">
      <img className="avatar__illustration" src="/assets/avatar-illustration.svg" alt="" />
      <img className="avatar__base" src="/assets/avatar.svg" alt="" width="20" height="20" />
    </span>
  )
}

function Quote({ quote }) {
  return (
    <figure className="quote">
      <blockquote>{quote.text}</blockquote>
      <figcaption>
        <Avatar />
        <div>
          <p className="quote__name">{quote.name}</p>
          <p className="quote__role">{quote.role}</p>
        </div>
      </figcaption>
    </figure>
  )
}

// The row is wider than the screen in the design, so it drifts sideways and loops.
// The copies after the first are only there to fill the loop.
const COPIES = [0, 1, 2]

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <RevealText className="display testimonials__heading">
          {'Kind words from the people\nI’ve built products with.'}
        </RevealText>
        <figure className="feature reveal reveal--block">
          <div className="feature__body">
            <blockquote className="reveal">{featuredQuote.text}</blockquote>
            <figcaption className="reveal">
              <p className="feature__name">{featuredQuote.name}</p>
              <p className="feature__role">{featuredQuote.role}</p>
            </figcaption>
          </div>
          <div className="feature__media">
            <img src={featuredQuote.image} alt={featuredQuote.name} loading="lazy" />
          </div>
        </figure>
      </div>
      <div className="quotes reveal reveal--block" tabIndex={0} role="group" aria-label="More testimonials">
        <div className="quotes__track">
          {COPIES.map((c) => (
            <div className="quotes__set" key={c} aria-hidden={c > 0 || undefined}>
              {quotes.map((q) => (
                <Quote key={q.name} quote={q} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
