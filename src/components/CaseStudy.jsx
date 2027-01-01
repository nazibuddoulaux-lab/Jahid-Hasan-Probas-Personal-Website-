import RevealText from './RevealText.jsx'
import useReveal from '../useReveal.js'
import { caseStudies, moreCards } from '../caseStudies.js'

// A picture keeps the proportions it has in Figma. whole: show all of it on white, instead of filling the frame.
function Picture({ of: [file, alt, width, height, { caption, whole } = {}], eager }) {
  return (
    <figure className="case__figure reveal reveal--block">
      <div className={`case__picture${whole ? ' case__picture--whole' : ''}`} style={{ aspectRatio: `${width} / ${height}` }}>
        <img src={`/assets/cases/${file}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} />
      </div>
      {caption && <figcaption><strong>{caption[0]}</strong><p>{caption[1]}</p></figcaption>}
    </figure>
  )
}

// Up to four short texts side by side. stats: the first line is a large number. large: a larger first line.
function Columns({ items, stats, large }) {
  return (
    <dl className={`case__columns${stats ? ' case__columns--stats' : ''}${large ? ' case__columns--large' : ''} reveal`} style={{ '--count': Math.max(3, items.length) }}>
      {items.map(([name, text]) => (
        <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
      ))}
    </dl>
  )
}

function Section({ title, big, text, list, rows, cards, columns, stats, quote }) {
  return (
    <section className="case__section">
      {title && big && <RevealText className="case__big">{title}</RevealText>}
      {title && !big && (
        <div className="case__head">
          <RevealText className="case__heading">{title}</RevealText>
          <div className="case__side">
            {text && <p className="reveal">{text}</p>}
            {list && (
              <dl className="case__list reveal">
                {list.map(([name, line]) => <div key={name}><dt>{name}</dt><dd>{line}</dd></div>)}
              </dl>
            )}
          </div>
        </div>
      )}
      {rows && (
        <div className="case__rows">
          {rows.map((row) => (
            <div className="case__row" key={row[0][0]} style={{ '--cols': row.map((picture) => `${picture[2]}fr`).join(' ') }}>
              {row.map((picture) => <Picture key={picture[0]} of={picture} />)}
            </div>
          ))}
        </div>
      )}
      {cards && (
        <div className="case__cards">
          {cards.map(([file, alt, name, line]) => (
            <article className="case__card reveal reveal--block" key={file}>
              <img src={`/assets/cases/${file}.webp`} alt={alt} width="384" height="312" loading="lazy" />
              <h3>{name}</h3>
              <p>{line}</p>
            </article>
          ))}
        </div>
      )}
      {columns && <Columns items={columns} large={big} />}
      {stats && <Columns items={stats} stats />}
      {quote && (
        <div className="case__quote">
          <figure>
            <blockquote className="reveal">{quote.text}</blockquote>
            {quote.by && <figcaption className="reveal">{quote.by}</figcaption>}
          </figure>
          <Picture of={quote.photo} />
        </div>
      )}
    </section>
  )
}

function More({ project }) {
  const own = caseStudies[project.id]?.more
  const cards = moreCards.filter((card) => (own ? own.includes(card.id) : card.id !== project.id)).slice(0, 2)
  return (
    <section className="case__section">
      <RevealText className="case__big">More case studies.</RevealText>
      <div className="case__row" style={{ '--cols': '1fr 1fr' }}>
        {cards.map((card) => (
          <a className="more reveal reveal--block" href={`#case/${card.id}`} key={card.id}>
            <span className="more__card">
              <span className="more__art">
                <img src={card.image} alt="" loading="lazy" draggable="false" />
                {card.logo && <img className="more__logo" src={card.logo} alt="" draggable="false" />}
              </span>
            </span>
            <strong>{card.title}</strong>
            <span className="more__text">{card.text}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

// A project's details page. All its content is in caseStudies.js.
export default function CaseStudy({ project }) {
  useReveal()
  const study = caseStudies[project.id]
  return (
    <article className="case container">
      <RevealText as="h1" className="display case__title">{study?.title ?? project.title}</RevealText>
      <p className="case__intro reveal">{study?.intro ?? project.intro}</p>
      <div className="case__cover">
        {study ? <Picture of={study.cover} eager /> : (
          <div className="case__picture reveal reveal--block" style={{ aspectRatio: '1320 / 752' }}>
            <img src={`/assets/work/${project.cover}`} alt="" />
          </div>
        )}
      </div>
      {study ? <Columns items={study.facts} /> : <p className="case__intro reveal">The full case study is coming soon.</p>}
      {study?.sections.map((section, i) => <Section key={i} {...section} />)}
      <More project={project} />
    </article>
  )
}
