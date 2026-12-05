// Glass buttons: while hovered, the gradient behind the frost speeds up.
// Changing the CSS animation-duration on :hover would make the gradient jump to a new spot,
// so instead we ramp the running animation's playback rate up and down smoothly.

const BUTTONS = '.hero__resume, .follow__link'
const HOVER_RATE = 4 // how much faster the gradient flows on hover
const RAMP_MS = 600 // time to speed up / slow back down

const ramps = new WeakMap()

function gradientOf(button) {
  return button.getAnimations({ subtree: true }).find((a) => a.animationName === 'glass-gradient')
}

function rampTo(button, target) {
  const anim = gradientOf(button)
  if (!anim) return
  cancelAnimationFrame(ramps.get(button))
  const from = anim.playbackRate
  const start = performance.now()
  const step = (now) => {
    const t = Math.min(1, (now - start) / RAMP_MS)
    const eased = 1 - (1 - t) ** 3 // ease-out, so the change feels fluid rather than abrupt
    anim.updatePlaybackRate(from + (target - from) * eased)
    if (t < 1) ramps.set(button, requestAnimationFrame(step))
  }
  ramps.set(button, requestAnimationFrame(step))
}

export function initGlassHover() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const onOver = (e) => {
    const button = e.target.closest?.(BUTTONS)
    if (!button || button.contains(e.relatedTarget)) return
    rampTo(button, HOVER_RATE)
  }
  const onOut = (e) => {
    const button = e.target.closest?.(BUTTONS)
    if (!button || button.contains(e.relatedTarget)) return
    rampTo(button, 1)
  }
  document.addEventListener('pointerover', onOver)
  document.addEventListener('pointerout', onOut)
}
