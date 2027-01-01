const BRIGHT = 1.05 // how densely the brightest areas are scribbled. Lower means fewer lines
const SHADOW = 0.06 // the few lines left in the darkest areas: beard, T-shirt, under the cap
const STEP = 2 // px between two points of a line
const LOOPS = 34 // loose loops flying out around the portrait
const GRID = 2 // the photo is read at this many points per px, so small details like the eyes survive
export const LINE = 0.5 // px: thickness of a line

// The same "random" numbers on every visit, so the drawing always looks the same
function randomizer(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// The drawing takes a moment to work out, so it is done in short turns that leave the page free to scroll.
// Gives up, returning null, once cancelled() is true.
export async function photoToScribble(image, width, height, room, cancelled) {
  const work = draw(image, width, height, room)
  while (true) {
    const until = performance.now() + 5
    while (performance.now() < until) {
      const { done, value } = work.next()
      if (done) return value
    }
    await new Promise((next) => setTimeout(next, 4))
    if (cancelled()) return null
  }
}

// Draws a photo as scribbled lines: bright areas get many, dark areas few.
// Returns a list of lines: points [x, y, x, y, …] in px, and how strongly the line is drawn (0–1). room is how far the loose loops may go past the sides.
function* draw(image, width, height, room) {
  const random = randomizer(7)
  const w = Math.floor(width)
  const h = Math.floor(height)
  const cols = w * GRID
  const rows = h * GRID
  const canvas = document.createElement('canvas')
  canvas.width = cols
  canvas.height = rows
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(image, 0, 0, cols, rows)
  const { data } = ctx.getImageData(0, 0, cols, rows)
  const inside = (x, y) => x >= 0 && x < cols && y >= 0 && y < rows && data[(y * cols + x) * 4 + 3] > 110
  const light = new Float32Array(cols * rows)
  for (let i = 0; i < light.length; i++) {
    light[i] = ((0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255) * (data[i * 4 + 3] / 255)
  }

  // left: how much line each spot still needs. Lines follow what is left and use it up.
  const left = new Float32Array(cols * rows).fill(-0.5)
  const outline = []
  for (let y = 0; y < rows; y++) {
    if (y % 16 === 0) yield
    for (let x = 0; x < cols; x++) {
      if (!inside(x, y)) continue
      let sum = 0
      let n = 0
      for (let dy = -12; dy <= 12; dy += 4) {
        for (let dx = -12; dx <= 12; dx += 4) {
          if (!inside(x + dx, y + dy)) continue
          sum += light[(y + dy) * cols + x + dx]
          n += 1
        }
      }
      const here = light[y * cols + x]
      const sharp = Math.min(1, Math.max(0, (here + (here - sum / n) * 1.7 - 0.05) / 0.62)) // sharpened, so the eyes and beard stay readable
      let tone = SHADOW + (BRIGHT - SHADOW) * sharp ** 1.25
      // The outline, so the black T-shirt doesn't melt into the dark footer
      const edge = (x > 2 && !inside(x - 3, y)) || (x < cols - 3 && !inside(x + 3, y)) || (y > 2 && !inside(x, y - 3))
      if (edge) {
        tone = Math.max(tone, 0.45)
        outline.push(x / GRID, y / GRID)
      }
      left[y * cols + x] = tone
    }
  }
  const need = (x, y) => {
    x = Math.round(x * GRID)
    y = Math.round(y * GRID)
    return x < 0 || y < 0 || x >= cols || y >= rows ? -0.6 : Math.max(-0.6, left[y * cols + x])
  }
  const around = (x, y) => {
    let sum = 0
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) sum += need(x + dx, y + dy)
    return sum / 25
  }
  // Half a px of line, spread a little so the next line keeps its distance
  const use = (x, y) => {
    const cx = Math.round(x * GRID)
    const cy = Math.round(y * GRID)
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        if (cx + dx < 0 || cy + dy < 0 || cx + dx >= cols || cy + dy >= rows) continue
        left[(cy + dy) * cols + cx + dx] -= (LINE * 0.5 * GRID * GRID * (3 - Math.abs(dx)) * (3 - Math.abs(dy))) / 81
      }
    }
  }

  const lines = []
  let misses = 0
  while (misses < 40 && lines.length < 1500) {
    yield
    // Start where the most is missing
    let best = 0
    let x = 0
    let y = 0
    for (let i = 0; i < 60; i++) {
      const tx = random() * w
      const ty = random() * h
      const n = around(tx, ty)
      if (n > best) [best, x, y] = [n, tx, ty]
    }
    if (best < 0.06) { misses += 1; continue }
    let angle = random() * Math.PI * 2
    let bend = 0
    let tired = 0
    const shade = Math.min(1, around(x, y) / 0.35) // 0 in the dark, 1 in the light
    const curl = 0.1 + shade * 0.4 // long calm arcs in the dark, tight curls in the light
    const swing = 0.02 + random() ** 2 * 0.3 * curl
    const side = random() < 0.5 ? -1 : 1
    const line = [x, y]
    const longest = 90 + random() * 210
    while (line.length / 2 < longest && tired < 12) {
      // Try a few bends, and take the one that passes over most of what is left
      let top = -Infinity
      let pick = 0
      for (let k = -3; k <= 3; k++) {
        const b = Math.max(-curl, Math.min(curl, bend + k * (0.02 + shade * 0.05)))
        let score = -Math.abs(b - side * swing) * 1.1 + random() * 0.12
        let a = angle
        let px = x
        let py = y
        for (let s = 0; s < 8; s++) {
          a += b
          px += Math.cos(a) * STEP
          py += Math.sin(a) * STEP
          score += need(px, py) * (1.2 - s * 0.1)
        }
        if (score > top) [top, pick] = [score, b]
      }
      bend = pick
      angle += bend
      tired = around(x, y) > 0 ? Math.max(0, tired - 1) : tired + 1
      for (let s = 0; s < STEP * 2; s++) {
        x += Math.cos(angle) / 2
        y += Math.sin(angle) / 2
        use(x, y)
      }
      if (y > h - 1) break
      line.push(x, y)
    }
    if (line.length > 24) lines.push({ points: line, strength: 0.5 + shade * 0.5 })
  }

  // Loose loops: leave the outline, swing out, and come back
  const scale = w / 473
  for (let i = 0; i < LOOPS && outline.length; i++) {
    const at = Math.floor(random() * (outline.length / 2)) * 2
    const cx = outline[at]
    const cy = outline[at + 1]
    const long = (26 + random() * 50) * scale
    const wide = long * (0.3 + random() * 0.45)
    const tilt = random() * Math.PI * 2
    const turns = Math.PI * (1.5 + random() * 2.4)
    const from = random() * Math.PI * 2
    const drift = (random() - 0.5) * 30 * scale
    const points = Math.ceil((turns * (long + wide)) / 2 / 2.5)
    let line = []
    for (let p = 0; p <= points; p++) {
      const t = from + (p / points) * turns
      const grow = 0.75 + 0.25 * Math.sin(t * 0.6 + from)
      const a = Math.cos(t) * long * grow
      const b = Math.sin(t) * wide * grow
      const px = cx + a * Math.cos(tilt) - b * Math.sin(tilt) + (p / points) * drift
      const py = cy + a * Math.sin(tilt) + b * Math.cos(tilt)
      if (py < h - 1 && px > -room && px < w + room) line.push(px, py)
      else {
        if (line.length > 12) lines.push({ points: line, strength: 0.45 })
        line = []
      }
    }
    if (line.length > 12) lines.push({ points: line, strength: 0.45 })
  }
  return lines
}
