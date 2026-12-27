import { Component, Suspense, lazy, type ReactNode } from 'react'

// The WebGL world ships in its own chunk so the first paint stays fast.
const Scene = lazy(() => import('./Scene'))

const supported = (() => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
})()

/** The page must read fine without the scene: no WebGL2, a blocked GPU, a chunk that fails to load. */
class Optional extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export function SceneLazy() {
  if (!supported) return null
  return (
    <Optional>
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Optional>
  )
}
