import RevealText from './RevealText.jsx'
import useReveal from '../useReveal.js'

// A project's details page. For now it shows the title, one line and a cover; the full story goes where the note is.
export default function CaseStudy({ project }) {
  useReveal()
  return (
    <article className="case container">
      <a className="case__back" href={`#${project.id}`}><span aria-hidden="true">←</span> Back to work</a>
      <RevealText as="h1" className="display case__title">{project.title}</RevealText>
      <p className="case__intro reveal">{project.intro}</p>
      <div className="case__cover reveal reveal--block">
        <img src={`/assets/work/${project.cover}`} alt="" />
      </div>
      <p className="case__soon reveal">The full case study is coming soon.</p>
    </article>
  )
}
