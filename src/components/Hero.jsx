import Actions from './Actions.jsx'
import RevealText from './RevealText.jsx'

export default function Hero() {
  return (
    <section className="hero container">
      <RevealText as="h1" className="display">
        I’m Probas, a senior product designer. For 10+ years, I’ve made complex products feel simple.
      </RevealText>
      <Actions />
    </section>
  )
}
