import CountUp from './CountUp.jsx'
import PortraitPuzzle from './PortraitPuzzle.jsx'

// Static solid squares from the design (left/top in hero px). The first one holds the 10+ counter.
const TILES = [
  { left: 360, top: 374, opacity: 0.1 },
  { left: 0, top: 134, opacity: 0.1 },
  { left: 1080, top: 134, opacity: 0.06 },
  { left: 1320, top: 494, opacity: 0.06 },
  { left: 960, top: 614, opacity: 0.06 },
]

// Hero (Figma node 1389:5325)
export default function Hero() {
  return (
    <header className="hero">
      <div className="hero__stage">
        {/* outer layer drifts left↔right, inner layer bobs up/down */}
        <div className="hero__glow" aria-hidden>
          <div className="hero__glow-float">
            <img src="/assets/hero-glow.svg" alt="" />
            <span className="hero__glow-grain" />
          </div>
        </div>
        <div className="hero__portrait" aria-hidden>
          <img src="/assets/hero-portrait.png" alt="" />
        </div>
        {/* ≥1024px the portrait is drawn by the puzzle pieces; this copy is for the reflowed layouts */}
        <PortraitPuzzle />
        {/* 120px grid that runs on past the design edges, so it still covers the screen when the
            hero is taller, shorter or wider than the 1440 × 854 design */}
        <span className="hero__grid" aria-hidden />

        {TILES.map((t) => (
          <span className="hero__tile" key={`${t.left}-${t.top}`} style={t} aria-hidden />
        ))}

        <div className="hero__intro">
          <span className="hero__badge">Product Designer</span>
          <h1 className="hero__title">
            I <span className="accent">design</span> because it’s fun. turns out, it works too.
          </h1>
        </div>

        <CountUp className="hero__years" to={10} suffix="+" />

        <p className="hero__about">
          I’m a designer with 10+ years of experience, but honestly—I do this because I love it.
          <br />I enjoy playing with ideas, pixels, and problems, and somehow turning all that fun into clean, usable
          products.
        </p>

        <a className="hero__resume" href="#" download>
          <span className="hero__resume-icon">
            <img src="/assets/icon-download.svg" alt="" />
          </span>
          Download Resume
        </a>
      </div>
    </header>
  )
}
