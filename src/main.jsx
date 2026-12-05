import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
import { initGlassHover } from './glassHover.js'

// The desktop design is 1440px wide. From 1024px up, the whole page is scaled
// proportionally (CSS zoom) so the layout always fills the viewport exactly —
// smaller on laptops, larger on big monitors. Below 1024px the tablet/mobile
// layouts in styles.css take over at normal scale.
const DESIGN_WIDTH = 1440
const SCALE_FROM = 1024

// The hero is designed 854px tall and must always fill exactly one screen. In design px the
// screen is (window height / zoom) tall: the hero takes that height, its content is scaled down
// to fit when the screen is shorter than the design, and centred vertically when it's taller.
const HERO_HEIGHT = 854

function updateZoom() {
  const root = document.documentElement
  const w = root.clientWidth // excludes the scrollbar
  const zoom = w >= SCALE_FROM ? w / DESIGN_WIDTH : 1
  const screenH = root.clientHeight / zoom
  const fit = Math.min(1, screenH / HERO_HEIGHT)
  root.style.setProperty('--zoom', String(zoom))
  root.style.setProperty('--screen-h', screenH.toFixed(2))
  root.style.setProperty('--hero-scale', fit.toFixed(4))
  root.style.setProperty('--hero-shift', ((screenH - HERO_HEIGHT * fit) / 2).toFixed(2))
}
updateZoom()
window.addEventListener('resize', updateZoom)
initGlassHover()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
