// Imperative bridge between the page (scroll, pointer, a few controls) and the persistent 3D scene.
// The scene reads these values every frame inside useFrame, without triggering React renders.
export const scrollBus = {
  /** scroll position in px */
  y: 0,
  /** 0..1 progress through the whole document */
  progress: 0,
  /** which section we are in, as a continuous index: 2 = skills, 2.5 = halfway into projects */
  chapter: 0,
  /** 1 while a section's title is on screen, falling to 0 as its content takes over */
  focus: 1,
  /** pages without sections (a project) hold the scene on one chapter */
  hold: null as number | null,
  /** selected skill group */
  pick: 0,
  /** 1 while the company list is open: the lights in the office are on */
  lights: 0,
  /** normalized pointer, -1..1 (0,0 = center); NaN until a mouse shows up */
  mx: NaN,
  my: NaN,
  /** overdrive easter egg intensity 0..1 */
  boost: 0,
  /** ask for a frame: with reduced motion the scene draws only when something changed */
  wake: () => {},
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/** Continuous section index at scroll position `y`. A section's shape forms while its top edge
 *  travels from 85% to 15% of the viewport height, so it is complete once the title is in place. */
export function chapterAt(y: number, h: number, tops: number[]): number {
  let c = 0
  for (let i = 1; i < tops.length; i++) c += clamp01((y + h * 0.85 - tops[i]) / (h * 0.7))
  return c
}

let tops: number[] = []

/** Re-read where the sections are. Call when the layout may have changed. */
export function measure(ids: string[]) {
  const found = ids.map((id) => document.getElementById(id))
  tops = found.every(Boolean) ? found.map((el) => el!.getBoundingClientRect().top + window.scrollY) : []
  track(window.scrollY)
}

export function track(y: number) {
  const h = window.innerHeight
  const max = document.documentElement.scrollHeight - h
  scrollBus.y = y
  scrollBus.progress = max > 0 ? clamp01(y / max) : 0
  if (scrollBus.hold !== null || !tops.length) {
    scrollBus.chapter = scrollBus.hold ?? 0
    scrollBus.focus = 1 - clamp01((y / h - 0.4) / 0.6)
  } else {
    scrollBus.chapter = chapterAt(y, h, tops)
    const into = (y - tops[Math.round(scrollBus.chapter)]) / h
    scrollBus.focus = 1 - clamp01((into - 0.35) / 0.5)
  }
  scrollBus.wake()
}

export function toggleOverdrive() {
  scrollBus.boost = scrollBus.boost > 0 ? 0 : 1
  scrollBus.wake()
  window.dispatchEvent(new CustomEvent('vk:overdrive'))
}

export function bindPointer() {
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    scrollBus.mx = (e.clientX / window.innerWidth) * 2 - 1
    scrollBus.my = (e.clientY / window.innerHeight) * 2 - 1
  }
  window.addEventListener('pointermove', onMove, { passive: true })
  return () => window.removeEventListener('pointermove', onMove)
}
