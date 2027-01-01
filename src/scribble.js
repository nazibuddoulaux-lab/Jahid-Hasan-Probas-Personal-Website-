const LIGHT = 1.45 // how densely the brightest areas are drawn. Lower means fewer strokes
const DEPTH = 1.5 // contrast between light and shadow. Higher makes the shadows deeper
const PEN = 0.46 // px: thickness of the pen
const STEP = 3 // px between two points of a line
const GRID = 2 // the photo is read at this many points per px, so small details survive
// The strokes that draw the portrait, from first to last: length in px, how far they stray from the shape's
// own direction (0–1), and how much light a spot must still need to get one
const STROKES = [
  { long: [34, 100], stray: 0.6, need: 0.3 },
  { long: [14, 48], stray: 0.55, need: 0.13 },
  { long: [5, 18], stray: 0.3, need: 0.11 },
]
const STRANDS = 60 // bundles of lines that run along the outline and come loose from it
const FLIGHTS = 52 // long lines that leave the head and shoulders
const FLICKS = 11 // quick back-and-forth scribbles around the shoulders and head
const LOOSE = 130 // long lines falling from the chest

// The same "random" numbers on every visit, so the drawing always looks the same
function randomizer(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Averages every value with its neighbours up to r away
function soften(values, w, h, r) {
  const pass = (from, count, length, step, jump) => {
    const to = new Float32Array(from.length)
    for (let c = 0; c < count; c++) {
      let sum = 0
      const at = (i) => from[c * jump + Math.min(length - 1, Math.max(0, i)) * step]
      for (let i = -r; i <= r; i++) sum += at(i)
      for (let i = 0; i < length; i++) {
        to[c * jump + i * step] = sum / (2 * r + 1)
        sum += at(i + r + 1) - at(i - r)
      }
    }
    return to
  }
  return pass(pass(values, h, w, 1, w), w, h, w, 1)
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

// Draws a photo with a pen, light on dark: single strokes that follow the shape and cross each other until they add up
// to the light and shade, and loose scribbles that leave it in all directions.
// Returns a list of lines: points [x, y, x, y, …] in px, and the parts they are drawn in: from and to (numbers of
// points), width in px and strength (0–1). room is how far loose lines may go past the photo on each side.
function* draw(image, width, height, room) {
  const random = randomizer(12)
  const between = (a, b) => a + random() * (b - a)
  const either = () => (random() < 0.5 ? -1 : 1)
  const w = Math.floor(width)
  const h = Math.floor(height)
  const scale = w / 451
  const cols = w * GRID
  const rows = h * GRID
  const canvas = document.createElement('canvas')
  canvas.width = cols
  canvas.height = rows
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(image, 0, 0, cols, rows)
  const { data } = ctx.getImageData(0, 0, cols, rows)
  const light = new Float32Array(cols * rows)
  const solid = new Float32Array(cols * rows)
  for (let i = 0; i < light.length; i++) {
    solid[i] = data[i * 4 + 3] / 255
    light[i] = (data[i * 4] / 255) * solid[i]
  }
  yield
  const near = soften(light, cols, rows, 7)
  yield

  // tone: how light each spot should look (0–1). left: how much line it still needs; every stroke uses some up.
  const tone = new Float32Array(cols * rows)
  const left = new Float32Array(cols * rows).fill(-0.5)
  for (let y = 0; y < rows; y++) {
    if (y % 64 === 0) yield
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x
      if (solid[i] < 0.45) continue
      // The chest and shoulders dissolve unevenly, instead of ending in a straight cut
      const across = (x / cols) * Math.PI * 2
      const ragged = 0.07 + 0.02 * Math.sin(across * 2.3 + 1) + 0.02 * Math.sin(across * 5.1)
      const under = (1 - y / rows - ragged * 0.3) / (ragged * 1.6)
      const beside = Math.min(x, cols - x) / cols / 0.14
      const fade = Math.min(1, Math.max(0, Math.min(under, beside)))
      const sharp = Math.min(1, Math.max(0, light[i] + (light[i] - near[i]) * 1.7))
      tone[i] = sharp ** DEPTH * fade
      left[i] = (0.085 + tone[i] * LIGHT) * fade - (1 - fade) * 0.15
    }
  }
  yield

  // The direction the shape runs in at each spot, as the two halves of a doubled angle
  const shape = soften(light, cols, rows, 3)
  let alongX = new Float32Array(cols * rows)
  let alongY = new Float32Array(cols * rows)
  for (let y = 1; y < rows - 1; y++) {
    for (let x = 1; x < cols - 1; x++) {
      const i = y * cols + x
      const gx = shape[i + 1] - shape[i - 1]
      const gy = shape[i + cols] - shape[i - cols]
      alongX[i] = gy * gy - gx * gx
      alongY[i] = -2 * gx * gy
    }
  }
  yield
  alongX = soften(soften(alongX, cols, rows, 12), cols, rows, 12)
  yield
  alongY = soften(soften(alongY, cols, rows, 12), cols, rows, 12)
  yield

  const cell = (x, y) => {
    x = Math.round(x * GRID)
    y = Math.round(y * GRID)
    return x < 0 || y < 0 || x >= cols || y >= rows ? -1 : y * cols + x
  }
  const need = (x, y) => {
    const i = cell(x, y)
    return i < 0 ? -0.8 : Math.max(-1, left[i])
  }
  const along = (x, y) => {
    const i = Math.max(0, cell(x, y))
    return Math.atan2(alongY[i], alongX[i]) / 2
  }
  // Spread a little, so the next stroke keeps its distance
  const use = (x, y, ink) => {
    const cx = Math.round(x * GRID)
    const cy = Math.round(y * GRID)
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        if (cx + dx < 0 || cy + dy < 0 || cx + dx >= cols || cy + dy >= rows) continue
        left[(cy + dy) * cols + cx + dx] -= (ink * GRID * GRID * (3 - Math.abs(dx)) * (3 - Math.abs(dy))) / 81
      }
    }
  }

  const lines = []
  // Adds a line that starts and ends thinner, like a pen landing and lifting
  const ink = (points, width, strength) => {
    const last = points.length / 2 - 1
    if (last < 2) return
    const a = Math.max(1, Math.round(last * between(0.08, 0.2)))
    const b = Math.max(a, Math.min(last - 1, Math.round(last * between(0.68, 0.88))))
    const parts = [{ from: 0, to: a, width: width * 0.6, strength: strength * 0.8 }]
    if (b > a) parts.push({ from: a, to: b, width, strength })
    parts.push({ from: b, to: last, width: width * 0.5, strength: strength * 0.75 })
    lines.push({ points, parts })
  }
  // A hand never draws an even curve: the bend changes along the way and the line trembles slightly.
  // Turning is limited, so nothing closes into a circle. Stops when ok says so.
  const pull = (x, y, a, long, bend, ok, rough = 1) => {
    const points = [x, y]
    const phase = random() * 6
    const swing = between(0.02, 0.05)
    let turned = 0
    for (let d = STEP; d <= long; d += STEP) {
      let turn = (bend * (1 + 0.8 * Math.sin(phase + d * swing)) + rough * (random() - 0.5) * 0.03) * STEP
      if (Math.abs(turned + turn) > 2) turn *= -0.3
      turned += turn
      a += turn
      x += Math.cos(a) * STEP
      y += Math.sin(a) * STEP
      if (!ok(x, y)) break
      points.push(x, y)
    }
    return points
  }

  // 1. The portrait
  for (const { long, stray, need: enough } of STROKES) {
    let misses = 0
    while (misses < 70 && lines.length < 5000) {
      yield
      let best = 0
      let x = 0
      let y = 0
      for (let i = 0; i < 24; i++) {
        const tx = random() * w
        const ty = random() * h
        const n = need(tx, ty)
        if (n > best) [best, x, y] = [n, tx, ty]
      }
      if (best < enough * 0.5) { misses += 1; continue }
      let top = enough * 0.4
      let pick = null
      for (let i = 0; i < 12; i++) {
        const free = random() < stray * 0.45
        const a = free ? random() * Math.PI : along(x, y) + (random() + random() - 1) * stray * 2
        const reach = between(long[0], long[1]) * scale ** 0.5
        const bend = either() * between(0.3, 1.7) / reach
        let over = 0
        const ok = (px, py) => {
          over = need(px, py) < -0.06 ? over + 1 : 0
          return over < 2
        }
        // Both ways from the spot, as one stroke
        const back = pull(x, y, a + Math.PI, reach * random(), -bend, ok)
        over = 0
        const ahead = pull(x, y, a, reach * random(), bend, ok)
        const points = []
        for (let p = back.length - 2; p > 0; p -= 2) points.push(back[p], back[p + 1])
        points.push(...ahead)
        const count = points.length / 2
        if (count < 3) continue
        let sum = 0
        for (let p = 0; p < points.length; p += 2) {
          const v = need(points[p], points[p + 1])
          sum += v < 0 ? v * 6 : v
        }
        const score = (sum / count) * Math.min(1.4, (count * STEP) / long[0]) ** 0.5
        if (score > top) [top, pick] = [score, points]
      }
      if (!pick) { misses += 0.5; continue }
      let lit = 0
      for (let p = 0; p < pick.length; p += 2) lit += tone[Math.max(0, cell(pick[p], pick[p + 1]))]
      lit /= pick.length / 2
      const strength = Math.min(1, (0.2 + Math.min(1, lit * 1.8) * 0.8) * between(0.85, 1.15))
      const wide = PEN * between(0.75, 1.3) * (0.8 + lit * 0.3)
      for (let p = 2; p < pick.length; p += 2) {
        for (let q = 0; q < 6; q++) {
          use(pick[p - 2] + ((pick[p] - pick[p - 2]) * q) / 6, pick[p - 1] + ((pick[p + 1] - pick[p - 1]) * q) / 6, wide * strength * STEP / 6)
        }
      }
      ink(pick, wide, strength)
    }
  }

  // 2. Loose lines
  const inside = (x, y) => x > -room.left && x < w + room.right && y > -room.top && y < h + room.bottom
  const filled = (x, y) => {
    const i = cell(x, y)
    return i >= 0 && solid[i] > 0.5
  }
  const edge = []
  for (let y = 3; y < h * 0.9; y += 2) {
    for (let x = 6; x < w - 6; x += 2) {
      if (filled(x, y) && (!filled(x - 3, y) || !filled(x + 3, y) || !filled(x, y - 3))) edge.push([x, y])
    }
  }
  if (!edge.length) return lines
  yield
  const halo = soften(soften(solid, cols, rows, 10), cols, rows, 10)
  yield
  const spot = () => edge[Math.floor(random() * edge.length)]
  // Away from the portrait at a spot on its outline
  const outward = (x, y) => {
    const at = (px, py) => halo[Math.max(0, cell(Math.min(w - 1, Math.max(0, px)), Math.min(h - 1, Math.max(0, py))))]
    return Math.atan2(at(x, y - 4) - at(x, y + 4), at(x - 4, y) - at(x + 4, y))
  }
  // Along the outline, in bundles of a few strokes that drift apart
  for (let n = 0; n < STRANDS; n++) {
    const [x, y] = spot()
    const way = either()
    const a = outward(x, y) + way * between(1.25, 1.6)
    const long = between(30, 130) * scale
    const bend = (way * between(-0.002, 0.012)) / scale
    for (let k = 1 + Math.floor(random() * 4); k > 0; k--) {
      ink(pull(x + between(-4, 4), y + between(-4, 4), a + between(-0.13, 0.13), long * between(0.6, 1.2), bend * between(0.6, 1.4), inside), PEN * between(0.7, 1.35), between(0.35, 0.85))
    }
  }
  // Away from it
  for (let n = 0; n < FLIGHTS; n++) {
    const [x, y] = spot()
    const way = either()
    const a = outward(x, y) + way * between(0.3, 1.3)
    ink(pull(x, y, a, between(60, 230) * scale, (way * between(0.003, 0.016)) / scale, inside), PEN * between(0.6, 1.2), between(0.3, 0.75))
  }
  // Back and forth without lifting the pen
  for (let n = 0; n < FLICKS; n++) {
    let [x, y] = spot()
    while (y < h * 0.22) [x, y] = spot() // not on top of the cap
    let a = outward(x, y) + between(-0.9, 0.9)
    x += Math.cos(a) * between(0, 26) * scale
    y += Math.sin(a) * between(0, 26) * scale
    const points = []
    for (let k = 3 + Math.floor(random() * 4); k > 0; k--) {
      const leg = pull(x, y, a, between(24, 85) * scale, between(-0.008, 0.008) / scale, inside)
      points.push(...(points.length ? leg.slice(2) : leg))
      ;[x, y] = leg.slice(-2)
      a += Math.PI + either() * between(0.12, 0.5)
    }
    ink(points, PEN * between(0.7, 1.2), between(0.45, 0.8))
  }
  // Falling from the chest
  for (let n = 0; n < LOOSE; n++) {
    const x = between(0.06, 0.94) * w
    const y = between(0.72, 0.95) * h
    if (!filled(x, y)) continue
    const way = x < w / 2 ? 1 : -1
    const a = random() < 0.45 ? Math.PI / 2 + between(-0.35, 0.35) : Math.PI / 2 + way * between(-0.6, 1.5)
    ink(pull(x, y, a, between(40, 190) * scale, either() * between(0.002, 0.016) / scale, inside), PEN * between(0.6, 1.2), between(0.25, 0.7))
  }
  return lines
}
