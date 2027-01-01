import RevealText from './RevealText.jsx'
import Strip from './Strip.jsx'
import { projects, ubix } from '../data.js'

export default function Work() {
  return (
    <>
      <section className="work" id="projects">
        <div className="container">
          <RevealText className="heading work__heading">A few of the teams I've had the chance to work with.</RevealText>
        </div>
        {projects.map((project) => (
          <article className="project" id={project.id} key={project.id}>
            <h3 className="project__title container"><span className="reveal">{project.title}</span></h3>
            <Strip project={project} />
          </article>
        ))}
      </section>
      <section className="ubix" id={ubix.id}>
        <div className="container">
          <RevealText className="heading ubix__heading">A few of the teams I've had the chance to work with.</RevealText>
        </div>
        <Strip project={ubix} />
      </section>
    </>
  )
}
