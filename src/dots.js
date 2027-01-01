const DENSITY = 0.6 // share of cells that get a dot in the brightest areas. Lower means fewer dots
const SHADOW = 0.35 // share of the dots kept in the darkest areas: beard, T-shirt, under the cap. Lower means fewer

// Turns a photo into a grid of dots: bright areas get many, dark areas few. Returns [x, y, x, y, …] in grid cells.
export function photoToDots(image, cols, rows) {
  const canvas = document.createElement('canvas')
  canvas.width = cols
  canvas.height = rows
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(image, 0, 0, cols, rows)
  const { data } = ctx.getImageData(0, 0, cols, rows)

  const inside = (x, y) => x >= 0 && x < cols && y < rows && (y < 0 ? false : data[(y * cols + x) * 4 + 3] > 110)
  const light = new Float32Array(cols * rows)
  for (let i = 0; i < light.length; i++) {
    light[i] = ((0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255) * (data[i * 4 + 3] / 255)
  }

  // Lift the shadows, and sharpen, so the eyes, beard and cap stay readable with only on/off dots
  const tone = new Float32Array(light.length)
  const keep = new Float32Array(light.length)
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let sum = 0
      let n = 0
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          if (!inside(x + dx, y + dy)) continue
          sum += light[(y + dy) * cols + x + dx]
          n += 1
        }
      }
      const here = light[y * cols + x]
      const around = n ? sum / n : here
      const lit = Math.min(1, Math.max(0, (around - 0.06) / 0.2)) // 0 in shadow, 1 in light
      keep[y * cols + x] = SHADOW + (1 - SHADOW) * lit * lit * (3 - 2 * lit)
      const sharp = Math.max(0, here + (here - around) * 1.4)
      tone[y * cols + x] = Math.min(DENSITY, 0.128 + (DENSITY - 0.05) * sharp ** 0.87) // never fully dark, so the beard and T-shirt keep a few dots
    }
  }

  // Atkinson dithering: each cell is on or off, and the rounding error is passed on to its neighbours
  const dots = []
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x
      const on = tone[i] > 0.5
      const error = (tone[i] - (on ? 1 : 0)) / 8
      for (const [dx, dy] of [[1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]]) {
        if (x + dx >= 0 && x + dx < cols && y + dy < rows) tone[i + dy * cols + dx] += error
      }
      if (!inside(x, y)) continue
      // The outline, so the black T-shirt doesn't melt into the dark footer
      const edge = (x > 0 && !inside(x - 1, y)) || (x < cols - 1 && !inside(x + 1, y)) || !inside(x, y - 1)
      if ((on && Math.random() < keep[i]) || edge) dots.push(x, y)
    }
  }
  return dots
}
