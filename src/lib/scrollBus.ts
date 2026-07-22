// Imperative bridge between the DOM scroll (Lenis), the pointer, and the
// persistent R3F scene. Values are read every frame inside useFrame without
// triggering React renders.
export const scrollBus = {
  /** 0..1 progress through the whole document */
  progress: 0,
  /** Lenis velocity (px/frame-ish), for particle streaking */
  velocity: 0,
  /** normalized pointer, -1..1 (0,0 = center) */
  mx: 0,
  my: 0,
  /** overdrive easter egg intensity 0..1 */
  boost: 0,
}

export function bindPointer() {
  const onMove = (e: PointerEvent) => {
    scrollBus.mx = (e.clientX / window.innerWidth) * 2 - 1
    scrollBus.my = (e.clientY / window.innerHeight) * 2 - 1
  }
  window.addEventListener('pointermove', onMove, { passive: true })
  return () => window.removeEventListener('pointermove', onMove)
}
