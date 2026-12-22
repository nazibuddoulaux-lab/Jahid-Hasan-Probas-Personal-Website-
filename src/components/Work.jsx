import RevealText from './RevealText.jsx'
import { work } from '../data.js'

function Case({ item, children }) {
  return (
    <article className={`case case--${item.id}`} id={item.id}>
      <div className="case__media reveal reveal--block">
        <img className="case__photo" src={item.image} alt={item.title} />
        {children}
      </div>
      <h3 className="case__title reveal">{item.title}</h3>
      <p className="case__text reveal">{item.text}</p>
    </article>
  )
}

export default function Work() {
  return (
    <section className="work" id="work">
      <RevealText className="heading">Featured Work</RevealText>
      <Case item={work.innercise} />
      <div className="work__pair">
        <Case item={work.ipdc} />
        <Case item={work.healio}>
          <img className="case__wordmark" src="/assets/healio-wordmark.svg" alt="" />
        </Case>
      </div>
      <RevealText className="heading work__ubix-heading">Making data science easier to work with at UBIX.</RevealText>
      <Case item={work.ubix} />
    </section>
  )
}
