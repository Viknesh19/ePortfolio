import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { allSections } from '../../data/profile'
import { scrollBus } from '../../lib/scrollBus'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const { pathname } = useLocation()
  const [at, setAt] = useState({ section: 0, pct: 0 })

  useEffect(
    () =>
      scrollYProgress.on('change', (v) => {
        const next = { section: Math.round(scrollBus.chapter), pct: Math.round(v * 100) }
        setAt((prev) => (prev.section === next.section && prev.pct === next.pct ? prev : next))
      }),
    [scrollYProgress],
  )

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed left-0 top-0 z-overlay h-1 w-full origin-left bg-brand"
        style={{ scaleX: scrollYProgress }}
      />
      {/* readout, desktop only */}
      {pathname === '/' && (
        <p
          aria-hidden
          className="text-halo fixed bottom-6 right-8 z-nav hidden font-mono text-label text-muted xl:block"
        >
          {allSections[at.section].label} <span className="ml-2 tabular-nums text-ink">{at.pct}%</span>
        </p>
      )}
    </>
  )
}
