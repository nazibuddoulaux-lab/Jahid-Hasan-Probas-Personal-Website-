import Actions from './Actions.jsx'
import Faq from './Faq.jsx'
import Link from './Link.jsx'
import RevealText from './RevealText.jsx'
import useReveal from '../useReveal.js'
import { links } from '../data.js'
import { bio, experience, questions, services } from '../about.js'

// The About Me page. All its content is in about.js.
export default function About() {
  useReveal()
  return (
    <article id="about">
      <section className="about__intro container">
        <div>
          <RevealText as="h1" className="display about__title" mutedLines={1}>
            {'About me.\nI design because it’s fun.\nTurns out, it works too.'}
          </RevealText>
          <p className="about__bio reveal">{bio}</p>
          <Actions />
        </div>
        <div className="about__photos reveal">
          <img className="about__photo about__photo--3" src="/assets/about/photo-3.webp" alt="" />
          <img className="about__photo about__photo--2" src="/assets/about/photo-2.webp" alt="" />
          <img className="about__photo about__photo--1" src="/assets/about/photo-1.webp" alt="Probas in a cap and a red checked shirt, looking to the side" />
        </div>
      </section>

      <section className="about__help container">
        <RevealText className="display">How I can help.</RevealText>
        <ul className="services">
          {services.map(({ name, text, image, crop }) => (
            <li className="service reveal reveal--block" key={name}>
              <img src={`/assets/about/${image}.webp`} alt="" loading="lazy" style={{ '--crop': crop }} />
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="about__section container">
        <RevealText className="display">{'Experience & education.'}</RevealText>
        <ol className="timeline">
          {experience.map(({ place, years, role, details, now }) => (
            <li className={`timeline__row reveal${now ? ' timeline__row--now' : ''}`} key={place}>
              <div className="timeline__place">
                <h3>{place}</h3>
                <p>{years}</p>
              </div>
              <div className="timeline__work">
                <h4>{role}</h4>
                {details && <ul>{details.map((line) => <li key={line}>{line}</li>)}</ul>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Faq id="questions" heading={'Questions people\nask me.'} items={questions} />

      <section className="about__section about__call container">
        <div>
          <RevealText className="display">Have a product in mind?</RevealText>
          <p className="reveal">Tell me what you’re building and what feels hard right now.</p>
        </div>
        <div className="reveal"><Link className="btn" href={links.bookACall}>Book a Call</Link></div>
      </section>
    </article>
  )
}
