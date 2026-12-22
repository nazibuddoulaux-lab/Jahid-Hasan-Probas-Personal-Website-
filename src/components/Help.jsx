import RevealText from './RevealText.jsx'
import { services } from '../data.js'

export default function Help() {
  return (
    <section className="help">
      <RevealText className="heading">How Can I Help You</RevealText>
      <div className="help__list">
        {services.map((s) => (
          <article className={`service service--${s.id} reveal reveal--block`} key={s.id}>
            <div className="service__body">
              <h3 className="service__title reveal">{s.title}</h3>
              <p className="service__text reveal">{s.text}</p>
              <a className="service__link reveal" href="#work" aria-label={`Related cases: ${s.title}`}>Related Cases</a>
            </div>
            <div className="service__media">
              <img src={s.image} alt="" loading="lazy" />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
