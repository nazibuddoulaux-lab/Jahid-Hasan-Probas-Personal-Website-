import Hero from './Hero.jsx'
import Work from './Work.jsx'
import Teams from './Teams.jsx'
import Testimonials from './Testimonials.jsx'
import Faq from './Faq.jsx'
import ViewCursor from './ViewCursor.jsx'
import useReveal from '../useReveal.js'

export default function Home() {
  useReveal()
  return (
    <>
      <Hero />
      <Work />
      <Teams />
      <Testimonials />
      <Faq />
      <ViewCursor />
    </>
  )
}
