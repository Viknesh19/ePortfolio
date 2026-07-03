import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

// Lazy, desktop-only 3D "network" background (Vanta + three).
// three/vanta are dynamically imported so they stay OUT of the main bundle and
// only load on capable devices. Falls back to the CSS <Background/> otherwise.
export function VantaBackground() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    if (window.matchMedia('(max-width: 1023px)').matches) return

    let effect: { destroy?: () => void } | undefined
    let cancelled = false

    ;(async () => {
      try {
        const THREE = await import('three')
        // Some Vanta UMD builds look for a global THREE.
        ;(window as unknown as { THREE?: unknown }).THREE = THREE
        const mod = (await import('vanta/dist/vanta.net.min')) as unknown as {
          default?: (o: Record<string, unknown>) => { destroy?: () => void }
        }
        const NET = mod.default ?? (mod as unknown as (o: Record<string, unknown>) => { destroy?: () => void })
        if (cancelled || !ref.current) return
        effect = NET({
          el: ref.current,
          THREE,
          mouseControls: true,
          touchControls: false,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 1,
          color: 0x21e6ff,
          backgroundColor: 0x0a1120,
          backgroundAlpha: 0,
          points: 12,
          maxDistance: 24,
          spacing: 16,
          showDots: true,
        })
      } catch {
        /* graceful: the CSS <Background/> remains visible */
      }
    })()

    return () => {
      cancelled = true
      effect?.destroy?.()
    }
  }, [reduce])

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10"
      style={{
        opacity: 0.55,
        // spread across the whole hero, fading softly at the edges
        maskImage: 'radial-gradient(140% 120% at 55% 35%, #000 55%, transparent 92%)',
        WebkitMaskImage: 'radial-gradient(140% 120% at 55% 35%, #000 55%, transparent 92%)',
      }}
    />
  )
}
