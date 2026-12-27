// Checks the data the 3D scene is built from: npm run check:scene
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildShapes, COLUMNS, SHAPES } from '../src/components/three/shapes.ts'
import { chapterAt } from '../src/lib/scrollBus.ts'

// one shape per section, in the same order
const profile = readFileSync(new URL('../src/data/profile.ts', import.meta.url), 'utf8')
// home, plus everything in the menu
const sections = 1 + profile.match(/const navLinks = \[([\s\S]*?)\n\]/)[1].match(/id: '/g).length
assert.equal(SHAPES.length, sections, `${SHAPES.length} shapes for ${sections} sections`)

// every point is a real number inside the room
for (const n of [16384, 7168]) {
  assert.equal(n % COLUMNS, 0, 'points must fill whole rows of the data texture')
  const points = buildShapes(n)
  for (let i = 0; i < points.length; i++) {
    const at = `shape ${Math.floor(i / 4 / n)}, point ${Math.floor(i / 4) % n}, ${'xyzw'[i % 4]} = ${points[i]}`
    assert.ok(Number.isFinite(points[i]) && Math.abs(points[i]) < 12, at)
  }
  assert.deepEqual(points, buildShapes(n), 'the shapes must come out the same every time')
}

// scrolling: a section's shape is complete when its title is in place, and never runs backwards
const tops = [0, 1000, 3000, 4200]
tops.forEach((top, i) => assert.equal(chapterAt(top, 800, tops), i))
for (let y = 0, last = 0; y < 5000; y += 10) {
  const c = chapterAt(y, 800, tops)
  assert.ok(c >= last && c <= 3)
  last = c
}

console.log(`${SHAPES.length} shapes, scroll positions: ok`)
