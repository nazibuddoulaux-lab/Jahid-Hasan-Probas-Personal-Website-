import Nav from './components/Nav.jsx'
import Home from './components/Home.jsx'
import WorkPage from './components/WorkPage.jsx'
import About from './components/About.jsx'
import Resume from './components/Resume.jsx'
import CaseStudy from './components/CaseStudy.jsx'
import Footer from './components/Footer.jsx'
import ViewCursor from './components/ViewCursor.jsx'
import usePage, { WORK, ABOUT, RESUME } from './usePage.js'
import useScrollTheme from './useScrollTheme.js'

export default function App() {
  const page = usePage()
  useScrollTheme()
  return (
    <div id="top">
      <Nav current={page?.hash} />
      <main>
        <div hidden={Boolean(page)}><Home /></div>
        {page === WORK && <WorkPage />}
        {page === ABOUT && <About />}
        {page === RESUME && <Resume />}
        {page?.id && <CaseStudy key={page.id} project={page} />}
      </main>
      <Footer />
      <ViewCursor />
    </div>
  )
}
