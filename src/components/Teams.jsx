import RevealText from './RevealText.jsx'
import { WALL, CELL_HEIGHT, cells, logos, ipdc } from './logoWall.js'

// Everything is placed in % of the wall, so the whole wall scales as one on small screens.
const box = (x, y, w, h) => ({
  left: `${(x / WALL.w) * 100}%`,
  top: `${(y / WALL.h) * 100}%`,
  width: `${(w / WALL.w) * 100}%`,
  height: `${(h / WALL.h) * 100}%`,
})
const src = (file) => `/assets/logos/${file}.svg`

export default function Teams() {
  return (
    <section className="teams container">
      <RevealText className="heading teams__heading">A few of the teams I've had the chance to work with.</RevealText>
      <div className="teams__wall reveal reveal--block">
        {logos.map((logo) => (
          <div key={logo.name} role="img" aria-label={logo.name} className="teams__logo">
            {logo.parts.map(([file, x, y, w, h, blend]) => (
              <img key={file} src={src(file)} alt="" style={{ ...box(logo.x + x, logo.y + y, w, h), mixBlendMode: blend }} />
            ))}
          </div>
        ))}
        <div role="img" aria-label={ipdc.name} className="teams__ipdc" style={box(ipdc.x, ipdc.y, ipdc.w, ipdc.h)}>
          {ipdc.parts.map(([file, top, right, bottom, left, mask]) => (
            <img
              key={file}
              className={mask && 'teams__ipdc-masked'}
              src={src(file)}
              alt=""
              style={{ top: `${top}%`, left: `${left}%`, width: `${100 - left - right}%`, height: `${100 - top - bottom}%` }}
            />
          ))}
        </div>
        {cells.map(([x, y, w]) => (
          <span key={`${x}-${y}`} className="teams__cell" style={box(x, y, w, CELL_HEIGHT)} />
        ))}
        <span className="teams__more">30+</span>
      </div>
    </section>
  )
}
