import Link from './Link.jsx'
import RevealText from './RevealText.jsx'
import useReveal from '../useReveal.js'
import { links } from '../data.js'
import { education, expertise, intro, jobs, skills, training } from '../resume.js'

function Section({ title, loose, children }) {
  return (
    <section className={`resume__section${loose ? ' resume__section--loose' : ''}`}>
      <RevealText className="heading">{title}</RevealText>
      {children}
    </section>
  )
}

// A job, or a course with no details
function Entry({ role, dates, company, type, place, points }) {
  return (
    <div className="resume__entry reveal">
      <div className="resume__role"><h3>{role}</h3><p>{dates}</p></div>
      <p className="resume__company">
        <strong>{company}</strong>
        {type && <span>{type}</span>}
        {place && <span>{place}</span>}
      </p>
      {points && (
        <ul>
          {points.map((point) => {
            const [line, list] = Array.isArray(point) ? point : [point]
            return (
              <li key={line}>
                {line}
                {list && <ul>{list.map(([name, text]) => <li key={name}><strong>{name}</strong>: {text}</li>)}</ul>}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

// The Resume page. All its content is in resume.js.
export default function Resume() {
  useReveal()
  return (
    <article className="resume container" id="resume">
      <header className="resume__intro">
        <RevealText as="h1" className="display">{intro.name}</RevealText>
        <p className="resume__title reveal">{intro.role}</p>
        <p className="resume__text reveal">{intro.text}</p>
        <p className="resume__contact reveal">
          <a href={`mailto:${intro.email}`}>{intro.email}</a>
          <Link href={links.linkedin}>LinkedIn</Link>
        </p>
      </header>
      <Section title="Core expertise">
        <ul className="resume__tags reveal">{expertise.map((name) => <li key={name}>{name}</li>)}</ul>
      </Section>
      <Section title="Experience" loose>{jobs.map((job) => <Entry key={job.company} {...job} />)}</Section>
      <Section title="Education">{education.map((entry) => <Entry key={entry.company} {...entry} />)}</Section>
      <Section title={'Certifications & training'}>{training.map((entry) => <Entry key={entry.company} {...entry} />)}</Section>
      <Section title={'Skills & tools'}>
        <dl className="resume__skills reveal">
          {skills.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
        </dl>
      </Section>
      <div className="resume__download reveal">
        <Link href={links.resume} download>
          <img src="/assets/icon-download-line.svg" alt="" width="20" height="20" />
          Download Resume
        </Link>
      </div>
    </article>
  )
}
