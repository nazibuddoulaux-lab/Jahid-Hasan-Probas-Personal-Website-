import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// The desktop design is 1440px wide. From 1024px up, the whole page is scaled
// proportionally (CSS zoom) so the layout always fills the viewport exactly —
// smaller on laptops, larger on big monitors. Below 1024px the tablet/mobile
// layouts in styles.css take over at normal scale.
const DESIGN_WIDTH = 1440
const SCALE_FROM = 1024

function updateZoom() {
  const w = document.documentElement.clientWidth // excludes the scrollbar
  const zoom = w >= SCALE_FROM ? w / DESIGN_WIDTH : 1
  document.documentElement.style.setProperty('--zoom', String(zoom))
}
updateZoom()
window.addEventListener('resize', updateZoom)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
