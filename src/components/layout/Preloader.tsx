import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { bootLines } from '../../data/showcase'
import { BOOT_MS } from '../../lib/boot'

// VK//OS boot: one big number and the line it is working on. The reactor lights up behind it.
export function Preloader() {
  const reduce = useReducedMotion()
  const [pct, setPct] = useState(reduce ? 100 : 0)

  useEffect(() => {
    if (reduce) return
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - start) / (BOOT_MS - 200), 1)
      setPct(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduce])

  const line = bootLines[Math.min(Math.floor((pct / 100) * bootLines.length), bootLines.length - 1)]

  return (
    <motion.div
      className="fixed inset-0 z-preloader flex flex-col justify-end bg-bg"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      role="status"
      aria-label="Loading"
    >
      <div className="container-x pb-12">
        <p className="wordmark font-display tabular-nums text-ink">{pct}</p>
        <p className="mt-4 font-mono text-label text-muted">{line}</p>
        <div className="mt-6 h-1 overflow-hidden rounded-full bg-ink/10">
          <div className="h-full origin-left bg-brand" style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
      </div>
    </motion.div>
  )
}
