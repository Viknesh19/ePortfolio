// Every section of the page re-forms the same particles into a new object. This file is the list of
// objects: one function per section, in page order (`allSections` in data/profile.ts).
//
// A point is [x, y, z, w]. xyz are world units around the core at 0,0,0. w is how much accent colour
// the point carries (0..1), 2 + k for "belongs to skill group k", which lights up when selected, or -1 for
// an office window, which lights up while the company list is open.

type Rand = () => number
type Point = [number, number, number, number]
type Shape = (r: Rand) => Point

const { sin, cos, abs, sqrt, min, max, pow, floor, hypot, PI } = Math
const TAU = PI * 2

/** Seeded, so the world is identical on every visit. */
function mulberry(seed: number): Rand {
  let s = seed
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
/** -1..1, most values near 0 */
const gauss = (r: Rand) => (r() + r() + r() - 1.5) / 1.5
const span = (r: Rand, a: number, b: number) => a + (b - a) * r()
const sphere = (r: Rand, R: number): [number, number, number] => {
  const z = r() * 2 - 1
  const a = r() * TAU
  const q = sqrt(1 - z * z) * R
  return [cos(a) * q, z * R, sin(a) * q]
}
/** A point on the outline of a w × h rectangle (half extents) */
const frame = (r: Rand, w: number, h: number): [number, number] => {
  const t = r() * (w + h) * 2
  const s = r() < 0.5 ? 1 : -1
  return t < w * 2 ? [t - w, h * s] : [w * s, t - w * 2 - h]
}

/* 0 home: rings of matter around the reactor. The shader spins and tilts these. */
const BANDS = [1.6, 2.2, 2.92, 3.02, 3.12, 3.4, 3.74]
const reactor: Shape = (r) => {
  const a = r() * TAU
  if (r() < 0.64) {
    const R = BANDS[floor(r() * BANDS.length)] + gauss(r) * 0.028
    return [cos(a) * R, gauss(r) * 0.014, sin(a) * R, R < 1.7 ? 1 : 0]
  }
  const R = 2.7 + pow(r(), 1.6) * 3.2
  return [cos(a) * R, gauss(r) * 0.05 * R, sin(a) * R, r() < 0.03 ? 1 : 0]
}

/* 1 about: a fingerprint, with the marks a scanner would pick out */
const MARKS = [
  [0.44, 0.98],
  [-0.66, 0.52],
  [0.82, 0.1],
  [-0.24, -0.3],
  [0.4, -0.92],
  [-0.72, -0.86],
]
const fingerprint: Shape = (r) => {
  const bulge = (x: number, y: number) => 0.75 * sqrt(max(0, 1 - (x / 1.6) ** 2 - (y / 2.2) ** 2)) - 0.4
  if (r() < 0.06) {
    const [mx, my] = MARKS[floor(r() * MARKS.length)]
    const a = r() * TAU
    const x = mx + cos(a) * 0.1
    const y = my + sin(a) * 0.1
    return [x, y, bulge(x, y) + 0.03, 1]
  }
  for (let k = 0; k < 80; k++) {
    const x = span(r, -1.45, 1.45)
    const y = span(r, -2, 2)
    if (abs(x / 1.45) ** 2.3 + abs(y / 2) ** 2.3 > 1) continue
    const qy = y + 0.2
    const d =
      hypot(x * 1.15, qy * (qy > 0 ? 0.8 : 0.6)) + 0.05 * sin(x * 3.1 + y * 1.7) + 0.04 * sin(y * 4.3 - x * 2.2)
    if (cos((d * TAU) / 0.185) < 0.45) continue
    // broken ridges
    if (sin(x * 9.1 + sin(y * 7.3) * 2) * sin(y * 8.7 + sin(x * 6.1) * 2) > 0.8) continue
    return [x, y, bulge(x, y), 0]
  }
  return [0, 0, 0, 0]
}

/* 2 skills: six linked nodes around a hub, one per skill group, clockwise from the top.
   The shader turns the selected one to the top. */
const NODES = Array.from({ length: 6 }, (_, j) => {
  const a = (j / 6) * TAU + PI / 2
  return [-cos(a) * 1.75, sin(a) * 1.75, sin(a * 2 + 0.6) * 0.6]
})
const constellation: Shape = (r) => {
  const j = floor(r() * 6)
  const n = NODES[j]
  const part = r()
  if (part < 0.42) {
    const [x, y, z] = sphere(r, 0.29)
    return [n[0] + x, n[1] + y, n[2] + z, 2 + j]
  }
  if (part < 0.54) {
    const a = r() * TAU
    return [n[0] + cos(a) * 0.46, n[1] + sin(a) * 0.46, n[2], 2 + j]
  }
  if (part < 0.76) {
    const t = lerp(0.24, 0.8, r())
    return [n[0] * t + gauss(r) * 0.012, n[1] * t + gauss(r) * 0.012, n[2] * t, 2 + j]
  }
  if (part < 0.9) {
    const m = NODES[(j + 1) % 6]
    const t = lerp(0.18, 0.82, floor(r() * 26) / 26)
    return [lerp(n[0], m[0], t), lerp(n[1], m[1], t), lerp(n[2], m[2], t), 0]
  }
  const [x, y, z] = sphere(r, 0.44)
  return [x, y, z, 0]
}

/* 3 projects: a rack of eight screens */
const screens: Shape = (r) => {
  const k = floor(r() * 8)
  const part = r()
  let x: number
  let y: number
  let w = 0
  if (part < 0.56) {
    ;[x, y] = frame(r, 1.3, 0.82)
    w = k === 0 ? 1 : 0
  } else if (part < 0.72) {
    x = span(r, -1.12, -0.12)
    y = lerp(-0.62, 0.62, floor(r() * 14) / 13)
  } else if (part < 0.88) {
    const row = floor(r() * 5)
    x = 0.12 + r() * [1, 0.86, 0.94, 0.6, 0.34][row]
    y = 0.6 - row * 0.24
  } else {
    x = span(r, -1.3, 1.3)
    y = span(r, -0.82, 0.82)
  }
  return [x - 0.95 + k * 0.3, y - 0.66 + k * 0.2, 1.7 - k * 0.55, w]
}

/* 4 company: three office towers after hours. A few windows are lit; the others wait for the switch. */
// x, z, half width, half depth, roof, windows across, floors
const TOWERS = [
  [0, 0, 0.8, 0.8, 1.9, 5, 15],
  [-1.55, 0.3, 0.55, 0.6, 0.1, 4, 8],
  [1.5, -0.15, 0.55, 0.6, 0.95, 4, 11],
]
const STREET = -2.1
const offices: Shape = (r) => {
  const part = r()
  if (part < 0.02) return [span(r, -0.16, 0.16), span(r, STREET, STREET + 0.34), 0.81, 1] // the door
  if (part < 0.03) return [0, span(r, 1.9, 2.4), 0, 1] // the mast
  if (part < 0.1) {
    // paving
    const [u, v] = [span(r, -1, 1), lerp(-1, 1, floor(r() * 9) / 8)]
    return r() < 0.5 ? [u * 2.7, STREET, v * 1.5, 0] : [v * 2.7, STREET, u * 1.5, 0]
  }
  const k = [0, 0, 0, 1, 2, 2][floor(r() * 6)]
  const [x, z, w, d, roof, across, floors] = TOWERS[k]
  if (part < 0.24) {
    const corner = (h: number) => (r() < 0.5 ? h : -h)
    return [x + corner(w), span(r, STREET, roof), z + corner(d), 0]
  }
  if (part < 0.34) {
    const [u, v] = frame(r, w, d)
    return [x + u, roof - (r() < 0.4 ? 0.09 : 0), z + v, 0]
  }
  const front = r() < 0.5 // or the left wall: the camera only sees these two
  const col = floor(r() * across)
  const row = floor(r() * floors)
  const u = ((col + span(r, 0.2, 0.8)) / across) * 2 - 1
  const y = lerp(STREET + 0.4, roof - 0.14, (row + span(r, 0.24, 0.76)) / floors)
  const s = sin(col * 12.9 + row * 78.2 + (front ? 0 : 37.7) + k * 91.3) * 43758.5
  const luck = s - floor(s)
  const light = luck < 0.08 ? 1 : luck < 0.7 ? -1 : 0
  return front ? [x + u * w, y, z + d, light] : [x - w, y, z + u * d, light]
}

/* 5 timeline: an hourglass, still running */
const glassAt = (y: number) => 0.06 + 1.1 * pow(sin(min(abs(y) / 1.6, 1) * PI * 0.5), 1.6)
const hourglass: Shape = (r) => {
  const part = r()
  const a = r() * TAU
  if (part < 0.3) {
    const y = lerp(-1.62, 1.62, floor(r() * 30) / 29)
    const R = glassAt(y)
    return [cos(a) * R, y, sin(a) * R, 0]
  }
  if (part < 0.46) {
    const s = r() < 0.5 ? 1 : -1
    const R = r() < 0.6 ? 1.34 : 1.34 * sqrt(r())
    return [cos(a) * R, s * (1.72 + (r() < 0.5 ? 0.1 : 0)), sin(a) * R, 0]
  }
  if (part < 0.54) {
    const p = (floor(r() * 3) / 3) * TAU + 0.5
    return [cos(p) * 1.24 + gauss(r) * 0.02, span(r, -1.72, 1.72), sin(p) * 1.24 + gauss(r) * 0.02, 0]
  }
  if (part < 0.72) {
    const y = 0.92 * sqrt(r())
    const R = glassAt(y) * 0.92 * sqrt(r())
    return [cos(a) * R, y, sin(a) * R, 0.35]
  }
  if (part < 0.92) {
    const h = 1 - sqrt(r())
    const R = (1 - h) * 1.05 * sqrt(r())
    return [cos(a) * R, -1.6 + h * 0.95, sin(a) * R, 0.35]
  }
  return [gauss(r) * 0.022, span(r, -0.75, 0.25), gauss(r) * 0.022, 1]
}

/* 6 systems: a database, three tiers */
const database: Shape = (r) => {
  const k = floor(r() * 3)
  const y0 = (k - 1) * 1.04
  const a = r() * TAU
  const R = 1.5
  const part = r()
  if (part < 0.42) return [cos(a) * R, y0 + (r() < 0.5 ? 0.38 : -0.38), sin(a) * R, 0]
  if (part < 0.72) {
    const q = (floor(r() * 72) / 72) * TAU
    return [cos(q) * R, y0 + lerp(-0.26, 0.26, floor(r() * 5) / 4), sin(q) * R, 0]
  }
  if (part < 0.95) {
    const q = lerp(0.35, R, floor(r() * 9) / 8)
    return [cos(a) * q, y0 + 0.38, sin(a) * q, 0]
  }
  const q = PI * 0.36 + (k + r()) * 0.16
  return [cos(q) * (R + 0.02), y0 + span(r, -0.2, 0.2), sin(q) * (R + 0.02), 1]
}

/* 7 code lab: </> */
const STROKES = [
  [-1.15, 1.02, -2.05, 0],
  [-2.05, 0, -1.15, -1.02],
  [1.15, 1.02, 2.05, 0],
  [2.05, 0, 1.15, -1.02],
  [0.42, 1.35, -0.42, -1.35],
]
const code: Shape = (r) => {
  const s = floor(r() * 5)
  const [x0, y0, x1, y1] = STROKES[s]
  const t = r()
  const len = hypot(x1 - x0, y1 - y0)
  const nx = -(y1 - y0) / len
  const ny = (x1 - x0) / len
  // the four long edges of a bar, then its faces
  let u = (r() < 0.5 ? 1 : -1) * 0.15
  let z = (r() < 0.5 ? 1 : -1) * 0.3
  if (r() < 0.42) {
    if (r() < 0.5) u = span(r, -0.15, 0.15)
    else z = span(r, -0.3, 0.3)
  }
  return [lerp(x0, x1, t) + nx * u, lerp(y0, y1, t) + ny * u, z, s === 4 ? 1 : 0]
}

/* 8 mobile: the car from CarTip, as a lidar scan. Nose points to +x. */
const AXLES = [1.42, -1.36]
const HUB = -0.56
// the silhouette over the top of the car, tail to nose
const TOP = [
  [-2.26, -0.1],
  [-2.2, 0.16],
  [-1.7, 0.25],
  [-0.8, 0.64],
  [-0.35, 0.7],
  [0.1, 0.65],
  [0.98, 0.21],
  [1.7, 0.1],
  [2.18, -0.06],
  [2.3, -0.3],
]
const outline = (x: number) => {
  let i = 1
  while (i < TOP.length - 1 && x > TOP[i][0]) i++
  const [x0, y0] = TOP[i - 1]
  const [x1, y1] = TOP[i]
  return lerp(y0, y1, min(1, max(0, (x - x0) / (x1 - x0))))
}
const roof = (x: number) => (outline(x - 0.12) + outline(x) + outline(x + 0.12)) / 3
/** Body seen from above: a long box with rounded corners. Returns the x of the skin at width z. */
const skin = (z: number, front: boolean, y: number) => {
  const reach = front ? 2.28 - max(0, y + 0.1) * 0.9 : 2.26 - max(0, y) * 0.3
  return (front ? 1 : -1) * reach * pow(max(0, 1 - pow(abs(z) / 0.95, 4.5)), 1 / 4.5)
}
const car: Shape = (r) => {
  const side = r() < 0.5 ? 1 : -1
  const part = r()
  if (part < 0.2) {
    const x0 = AXLES[floor(r() * 2)]
    const a = r() * TAU
    if (r() < 0.72) {
      const b = r() * TAU
      const R = 0.3 + cos(b) * 0.05
      return [x0 + cos(a) * R, HUB + sin(a) * R, side * (0.84 + sin(b) * 0.08), 0]
    }
    const s = (floor(r() * 5) / 5) * TAU
    const R = r() * 0.25
    return [x0 + cos(s) * R, HUB + sin(s) * R, side * 0.9, 0]
  }
  if (part < 0.27) {
    // light bars, front and back, following the skin
    if (r() < 0.5) {
      const z = side * span(r, 0.4, 0.86)
      const y = -0.12 - r() * 0.05
      return [skin(z, true, y) + 0.02, y, z, 1]
    }
    const z = span(r, -0.86, 0.86)
    const y = 0.02 + r() * 0.04
    return [skin(z, false, y) - 0.02, y, z, 1]
  }
  if (part < 0.36) {
    // side glass
    const t = r()
    const pick = floor(r() * 4)
    const p =
      pick === 0
        ? [lerp(-1.5, 0.86, t), 0.23]
        : pick === 1
          ? [lerp(-0.74, 0.1, t), 0.61]
          : pick === 2
            ? [lerp(-1.5, -0.74, t), lerp(0.23, 0.61, t)]
            : r() < 0.6
              ? [lerp(0.86, 0.1, t), lerp(0.23, 0.61, t)]
              : [-0.3, lerp(0.23, 0.61, t)]
    return [p[0], p[1], side * lerp(0.84, 0.62, (p[1] - 0.23) / 0.38), 0]
  }
  for (let k = 0; k < 40; k++) {
    if (r() < 0.52) {
      // lines along the car over bonnet, roof and boot
      const z = lerp(-0.86, 0.86, floor(r() * 19) / 18)
      const x = span(r, skin(z, false, 0), skin(z, true, 0))
      const shoulder = 0.22 + (max(0, 0.84 - abs(z)) / 0.24) * 0.5
      return [x, min(roof(x), shoulder) - 0.04 * pow(abs(z) / 0.86, 4), z, 0]
    }
    // level slices round the lower body
    const y = lerp(-0.56, 0.12, floor(r() * 13) / 12)
    let x: number
    let z: number
    if (r() < 0.62) {
      x = span(r, -1.95, 1.95)
      z = side * (0.93 - 0.08 * abs(y + 0.12))
      if (y > roof(x) - 0.03) continue
      if (AXLES.some((ax) => hypot(x - ax, y - HUB) < 0.41)) continue
    } else {
      z = span(r, -0.93, 0.93)
      x = skin(z, r() < 0.5, y)
      if (abs(z) > 0.7 && AXLES.some((ax) => hypot(x - ax, y - HUB) < 0.41)) continue
    }
    return [x, y, z, 0]
  }
  return [0, 0.7, 0, 0]
}

/* 9 education: a graduation cap */
const cap: Shape = (r) => {
  const part = r()
  if (part < 0.5) {
    const [u, v] = r() < 0.55 ? frame(r, 1.42, 1.42) : [span(r, -1.42, 1.42), lerp(-1.42, 1.42, floor(r() * 16) / 15)]
    const q = PI / 4
    return [u * cos(q) - v * sin(q), 0.62 + (r() < 0.5 ? 0.07 : 0), u * sin(q) + v * cos(q), 0]
  }
  if (part < 0.86) {
    const a = r() * TAU
    const y = lerp(-0.42, 0.56, floor(r() * 9) / 8)
    const R = 0.98 - (y + 0.42) * 0.08
    return [cos(a) * R, y, sin(a) * R, 0]
  }
  // tassel: over the board, down from the corner
  const t = r()
  if (t < 0.4) return [lerp(0, 1.5, t / 0.4), 0.72, lerp(0, 0.95, t / 0.4), 1]
  if (t < 0.62) return [1.5, lerp(0.72, -0.2, (t - 0.4) / 0.22), 0.95, 1]
  const f = r()
  return [1.5 + gauss(r) * 0.11 * (0.4 + f), -0.2 - f * 0.62, 0.95 + gauss(r) * 0.11 * (0.4 + f), 1]
}

/* 10 contact: a gate, facing you. The shader spins this one too. */
const gate: Shape = (r) => {
  const a = r() * TAU
  const part = r()
  if (part < 0.5) {
    const R = [1.72, 1.94, 1.99, 2.12][floor(r() * 4)] + gauss(r) * 0.018
    return [cos(a) * R, sin(a) * R, gauss(r) * 0.05, R < 1.8 ? 1 : 0]
  }
  const s = pow(r(), 0.7)
  const arm = (floor(r() * 5) / 5) * TAU + s * 1.9 + gauss(r) * 0.22
  const R = 2.1 + s * 2.8
  return [cos(arm) * R, sin(arm) * R, -s * 1.4 + gauss(r) * 0.12, 0]
}

export const SHAPES: Shape[] = [
  reactor,
  fingerprint,
  constellation,
  screens,
  offices,
  hourglass,
  database,
  code,
  car,
  cap,
  gate,
]

export const COLUMNS = 128

/** All shapes for `n` particles (a multiple of COLUMNS) as rows of RGBA floats, one shape after another. */
export function buildShapes(n: number): Float32Array {
  const out = new Float32Array(n * SHAPES.length * 4)
  const dust = floor(n * 0.08) // never joins a shape: it is the air in the room
  SHAPES.forEach((shape, k) => {
    const r = mulberry(1000 + k)
    const air = mulberry(7)
    for (let i = 0; i < n; i++) {
      const p: Point = i < dust ? [span(air, -9, 9), span(air, -2.2, 5), span(air, -9, 5), 0] : shape(r)
      out.set(p, (k * n + i) * 4)
    }
  })
  return out
}
