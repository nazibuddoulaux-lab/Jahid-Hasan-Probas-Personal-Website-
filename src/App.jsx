import Nav from './components/Nav.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import CaseStudy from './components/CaseStudy.jsx'
import Footer from './components/Footer.jsx'
import ViewCursor from './components/ViewCursor.jsx'
import usePage, { ABOUT } from './usePage.js'
import useScrollTheme from './useScrollTheme.js'

export default function App() {
  const page = usePage()
  useScrollTheme()
  return (
    <div id="top">
      <Nav current={page === ABOUT ? '#about' : null} />
      <main>
        <div hidden={Boolean(page)}><Home /></div>
        {page === ABOUT && <About />}
        {page && page !== ABOUT && <CaseStudy key={page.id} project={page} />}
      </main>
      <Footer />
      <ViewCursor />
    </div>
  )
}
