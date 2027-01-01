import Link from './Link.jsx'
import RevealText from './RevealText.jsx'
import useReveal from '../useReveal.js'
import { links } from '../data.js'
import { callToAction, intro, workList } from '../workList.js'

function Row({ id, name, text, images, services, href }) {
  const Box = href ? 'a' : 'div'
  return (
    <li className="reveal">
      <Box className="work-row" href={href}>
        <h2>{name}</h2>
        <p className="work-row__text">{text}</p>
        {services && <p className="work-row__services">{services}</p>}
        {images && (
          <div className="work-row__images">
            {images.map((height, i) => (
              <span key={i} style={{ aspectRatio: `126 / ${height}` }}>
                <img src={`/assets/work-list/${id}-${i + 1}.webp`} alt="" draggable="false" />
              </span>
            ))}
          </div>
        )}
      </Box>
    </li>
  )
}

// The Work page. All its content is in workList.js.
export default function WorkPage() {
  useReveal()
  return (
    <article className="work-page container">
      <header className="work-page__head">
        <RevealText as="h1" className="display">{intro.title}</RevealText>
        <p className="work-page__soft reveal">{intro.text}</p>
      </header>
      <ul className="work-page__list">{workList.map((project) => <Row key={project.id} {...project} />)}</ul>
      <section className="work-page__call">
        <div>
          <RevealText className="display">{callToAction.title}</RevealText>
          <p className="work-page__soft reveal">{callToAction.text}</p>
        </div>
        <div className="reveal"><Link className="btn" href={links.bookACall}>Book a Call</Link></div>
      </section>
    </article>
  )
}
