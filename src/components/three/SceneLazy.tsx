import { Suspense, lazy } from 'react'

const Scene = lazy(() => import('./Scene'))

// The WebGL world ships in its own chunk so the first paint stays fast.
export function SceneLazy() {
  return (
    <Suspense fallback={null}>
      <Scene />
    </Suspense>
  )
}
