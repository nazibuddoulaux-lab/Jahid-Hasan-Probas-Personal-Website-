import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Logos from './components/Logos.jsx'
import PinnedLayer from './components/PinnedLayer.jsx'
import { Showreel, PartnerCards, Work, WhyMe, Testimonials, Faq, Follow } from './components/Sections.jsx'
import Process from './components/Process.jsx'

export default function App() {
  return (
    <div className="page" id="top">
      <Nav />
      {/* hero + logos stay pinned while the show reel scrolls up over them */}
      <PinnedLayer
        pinned={
          <>
            <Hero />
            <Logos />
          </>
        }
      >
        <Showreel />
      </PinnedLayer>
      <main>
        <PartnerCards />
        <Work />
        <WhyMe />
        <Process />
        <Testimonials />
        <Faq />
      </main>
      <Follow />
    </div>
  )
}
