import Hero from './Hero.jsx'
import Tools from './Tools.jsx'
import Work from './Work.jsx'
import Teams from './Teams.jsx'
import Process from './Process.jsx'
import Testimonials from './Testimonials.jsx'
import Faq from './Faq.jsx'
import useReveal from '../useReveal.js'
import { faqs } from '../data.js'

export default function Home() {
  useReveal()
  return (
    <>
      <Hero />
      <Tools />
      <Work />
      <Teams />
      <Process />
      <Testimonials />
      <Faq heading="Kind words from the people I’ve built products with." items={faqs} />
    </>
  )
}
