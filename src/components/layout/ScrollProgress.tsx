import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  const [pct, setPct] = useState(0)

  useEffect(
    () => scrollYProgress.on('change', (v) => setPct(Math.round(v * 100))),
    [scrollYProgress],
  )

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed left-0 top-0 z-overlay h-[3px] w-full origin-left"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, hsl(var(--brand)), hsl(var(--accent)))',
          boxShadow: '0 0 12px hsl(var(--brand) / 0.6)',
        }}
      />
      {/* HUD readout — desktop only */}
      <div
        aria-hidden
        className="fixed bottom-5 right-6 z-nav hidden select-none font-mono text-[0.65rem] tracking-[0.25em] text-muted/80 lg:block"
      >
        SCROLL {String(pct).padStart(3, '0')}%
      </div>
    </>
  )
}
