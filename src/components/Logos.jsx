// Client logo marquee (Figma 1393:6375 + edge fades 1391:5378 / 1391:5379).
// Each logo sits in an outlined pill; the strip scrolls right → left forever and pauses on hover.

const A = '/assets/clients/'

// w/h = logo size inside the pill; wide = pills with 39.9px side padding in the design
const LOGOS = [
  { name: 'Harmony', src: 'harmony.svg', w: 112.789, h: 21.545 },
  { name: 'Joseph Group', joseph: true },
  { name: 'Zydus', src: 'zydus.svg', w: 59.848, h: 31.919, wide: true },
  { name: 'UBIX', src: 'ubix.svg', w: 66.988, h: 21.548, wide: true },
  { name: 'Client', src: 'client-mark.svg', w: 27.131, h: 34.313, wide: true },
  { name: 'Near', src: 'near.svg', w: 66.6, h: 17.556, wide: true },
  { name: 'Torrent Pharma', src: 'torrent-pharma.svg', w: 82.164, h: 25.333 },
  { name: 'IPDC Finance', src: 'ipdc.svg', w: 75.808, h: 23.939 },
  { name: 'Adminify', src: 'adminify.svg', w: 102.141, h: 22.43 },
  { name: 'HeartStamp', src: 'heartstamp.svg', w: 94.306, h: 24.665 },
  { name: 'Deutsche Technik', src: 'deutsche-technik.png', w: 100.835, h: 24.665 },
  { name: 'VIO Resume', src: 'vio-resume.svg', w: 90.969, h: 28.727 },
  { name: 'Bustan', chip: 'bustan-chip.svg', w: 115.785 }, // exported with its own pill outline
  { name: 'Deutsche Aligners', src: 'deutsche-aligners.png', w: 62.387, h: 29.017 },
  { name: 'Announ', src: 'announ.svg', w: 104.602, h: 19.356 },
  { name: 'Guidally', src: 'guidally.svg', w: 75.596, h: 17.211 },
]

function Logo({ logo }) {
  if (logo.chip) {
    return <img className="client client--image" src={A + logo.chip} alt={logo.name} width={logo.w} height="64" />
  }

  if (logo.joseph) {
    // mark + two stacked word lines, laid out like the design (gap 3.69px)
    return (
      <div className="client" role="img" aria-label={logo.name}>
        <div className="client__joseph">
          <img src={`${A}joseph-group-mark.svg`} alt="" style={{ width: 38.831, height: 19.151 }} />
          <span className="client__joseph-text">
            <img src={`${A}joseph-group-arabic.svg`} alt="" style={{ width: 73.848, height: 9.867 }} />
            <img src={`${A}joseph-group-text.svg`} alt="" style={{ width: 73.681, height: 7.699 }} />
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className={`client${logo.wide ? ' client--wide' : ''}`}>
      <img src={A + logo.src} alt={logo.name} style={{ width: logo.w, height: logo.h }} />
    </div>
  )
}

export default function Logos() {
  return (
    <section className="marquee" aria-label="Clients">
      <div className="marquee__track">
        {/* two identical copies so the loop is seamless; the copy is hidden from screen readers */}
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy} aria-hidden={copy === 1 || undefined}>
            {LOGOS.map((l) => (
              <Logo logo={l} key={l.name} />
            ))}
          </div>
        ))}
      </div>
      <span className="marquee__fade marquee__fade--left" aria-hidden />
      <span className="marquee__fade marquee__fade--right" aria-hidden />
    </section>
  )
}
