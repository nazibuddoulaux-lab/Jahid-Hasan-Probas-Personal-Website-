import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Help from './components/Help.jsx'
import Teams from './components/Teams.jsx'
import Testimonials from './components/Testimonials.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import useReveal from './useReveal.js'
import useScrollTheme from './useScrollTheme.js'

export default function App() {
  useScrollTheme()
  useReveal()
  return (
    <div id="top">
      <Nav />
      <main>
        <Hero />
        <div className="container work-layout">
          <Work />
          <Help />
        </div>
        <Teams />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
