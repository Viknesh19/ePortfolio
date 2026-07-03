import { Suspense, lazy, useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const Hero3D = lazy(() => import('./Hero3D'))

// Desktop-only, motion-allowed, lazy-loaded WebGL hero object.
// Kept out of the main bundle; the CSS <Background/> covers everything else.
export function Hero3DLazy() {
  const reduce = useReducedMotion()
  const [ok, setOk] = useState(false)

  useEffect(() => {
    if (reduce) return
    if (window.matchMedia('(max-width: 1023px)').matches) return
    setOk(true)
  }, [reduce])

  if (!ok) return null
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <Suspense fallback={null}>
        <Hero3D />
      </Suspense>
    </div>
  )
}
