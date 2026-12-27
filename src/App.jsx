import Nav from './components/Nav.jsx'
import Home from './components/Home.jsx'
import CaseStudy from './components/CaseStudy.jsx'
import Footer from './components/Footer.jsx'
import ViewCursor from './components/ViewCursor.jsx'
import usePage from './usePage.js'
import useScrollTheme from './useScrollTheme.js'

export default function App() {
  const project = usePage()
  useScrollTheme()
  return (
    <div id="top">
      <Nav />
      <main>
        <div hidden={Boolean(project)}><Home /></div>
        {project && <CaseStudy key={project.id} project={project} />}
      </main>
      <Footer />
      <ViewCursor />
    </div>
  )
}
