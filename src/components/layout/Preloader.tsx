import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// Archimedean "spiral search" particle loader (math-curve loader).
const SVG_NS = 'http://www.w3.org/2000/svg'
const PARTICLES = 80
const TRAIL_SPAN = 0.28
const DURATION = 4200
const TURNS = 4
const BASE_R = 8
const AMP_R = 8.5
const PULSE = 2.4

export function Preloader() {
  const groupRef = useRef<SVGGElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const group = groupRef.current
    if (!group) return

    const nodes: SVGCircleElement[] = []
    for (let i = 0; i < PARTICLES; i++) {
      const c = document.createElementNS(SVG_NS, 'circle')
      c.setAttribute('fill', 'currentColor')
      group.appendChild(c)
      nodes.push(c)
    }

    const point = (p: number, detail: number) => {
      const t = p * Math.PI * 2
      const angle = t * TURNS
      const r = BASE_R + (1 - Math.cos(t)) * (AMP_R + detail * PULSE)
      return { x: 50 + Math.cos(angle) * r, y: 50 + Math.sin(angle) * r }
    }
    const norm = (p: number) => ((p % 1) + 1) % 1

    const start = performance.now()
    let raf = 0
    const render = (now: number) => {
      const time = now - start
      const progress = (time % DURATION) / DURATION
      const detail = 0.52 + ((Math.sin(((time % 6800) / 6800) * Math.PI * 2 + 0.55) + 1) / 2) * 0.48
      nodes.forEach((node, i) => {
        const off = i / (PARTICLES - 1)
        const pt = point(norm(progress - off * TRAIL_SPAN), detail)
        const fade = Math.pow(1 - off, 0.56)
        node.setAttribute('cx', pt.x.toFixed(2))
        node.setAttribute('cy', pt.y.toFixed(2))
        node.setAttribute('r', (0.9 + fade * 2.6).toFixed(2))
        node.setAttribute('opacity', (0.04 + fade * 0.96).toFixed(3))
      })
      raf = requestAnimationFrame(render)
    }
    raf = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(raf)
      nodes.forEach((n) => n.remove())
    }
  }, [reduce])

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center"
      style={{ background: 'hsl(var(--bg))' }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      <div className="grid place-items-center gap-6 text-brand">
        <svg viewBox="0 0 100 100" className="h-36 w-36 overflow-visible sm:h-44 sm:w-44" fill="none" aria-hidden>
          <g ref={groupRef} />
        </svg>
        <div className="text-center">
          <div className="font-display text-lg font-semibold text-ink">Viknesh</div>
          <div className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-muted">
            Loading portfolio
          </div>
        </div>
      </div>
    </motion.div>
  )
}
