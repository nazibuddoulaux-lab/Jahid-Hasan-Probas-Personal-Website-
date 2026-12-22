import Link from './Link.jsx'
import RevealText from './RevealText.jsx'
import { links } from '../data.js'

export default function Hero() {
  return (
    <section className="hero container" id="about">
      <RevealText as="h1" className="display">
        I’m Probas, a senior product designer. For 10+ years, I’ve made complex products feel simple.
      </RevealText>
      <div className="hero__actions reveal">
        <Link className="btn" href={links.bookACall}>Book a Call</Link>
        <Link className="hero__resume" href={links.resume}>
          <img src="/assets/icon-download.svg" alt="" width="24" height="24" />
          Download Resume
        </Link>
      </div>
    </section>
  )
}
