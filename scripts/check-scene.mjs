// Checks the data the 3D scene is built from, and that every project has its pictures: npm run check:scene
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { buildShapes, COLUMNS, SHAPES } from '../src/components/three/shapes.ts'
import { projects, skillGroups } from '../src/data/profile.ts'
import { chapterAt } from '../src/lib/scrollBus.ts'

// one shape per section, in the same order
const profile = readFileSync(new URL('../src/data/profile.ts', import.meta.url), 'utf8')
// home, plus everything in the menu
const sections = 1 + profile.match(/const navLinks = \[([\s\S]*?)\n\]/)[1].match(/id: '/g).length
assert.equal(SHAPES.length, sections, `${SHAPES.length} shapes for ${sections} sections`)

// so do the camera views and the size of the nucleus: a missing number would frame every later section wrong
const read = (f) => readFileSync(new URL(`../src/components/three/${f}.tsx`, import.meta.url), 'utf8')
const tables = [...read('Scene').match(/const VIEWS = \{[\s\S]*?\n\}/)[0].matchAll(/\w+: (\[.*\])/g), read('objects').match(/const NUCLEUS = (\[.*\])/)]
assert.equal(tables.length, 11)
for (const [text, list] of tables) assert.equal(JSON.parse(list).length, SHAPES.length, `one number per section: ${text}`)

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

// projects: the two layers of the render, every real screen that is described, and no dead skill links
const ids = projects.map((p) => p.id)
assert.equal(new Set(ids).size, ids.length, 'project ids must be unique')
for (const p of projects) {
  const files = [`art/${p.id}`, `art/${p.id}-light`, ...(p.screens ?? []).map((_, i) => `screens/${p.id}-${i + 1}`)]
  for (const f of files) assert.ok(existsSync(new URL(`../public/img/${f}.webp`, import.meta.url)), `missing public/img/${f}.webp`)
}
for (const id of skillGroups.flatMap((g) => g.proof)) assert.ok(ids.includes(id) || id.includes(' '), `no project "${id}"`)

console.log(`${SHAPES.length} shapes, scroll positions, ${ids.length} projects with their pictures: ok`)
