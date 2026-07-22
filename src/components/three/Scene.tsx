import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollBus } from '../../lib/scrollBus'
import {
  Starfield,
  GridFloor,
  HoloCore,
  DriftParticles,
  GlyphField,
  palette,
  type SceneQuality,
} from './objects'

/* Palette stops along the scroll journey (dark mode) */
const STOPS = [
  { p: 0.0, a: '#22d9ff', b: '#5b8cff', c: '#b26bff' }, // hero — cyan
  { p: 0.28, a: '#5b8cff', b: '#22d9ff', c: '#b26bff' }, // skills — blue
  { p: 0.52, a: '#b26bff', b: '#5b8cff', c: '#ff5bd0' }, // projects — violet
  { p: 0.76, a: '#2ee6c8', b: '#22d9ff', c: '#5b8cff' }, // systems — teal
  { p: 1.0, a: '#22d9ff', b: '#b26bff', c: '#5b8cff' }, // contact — cyan portal
]

const BOOST_COLOR = new THREE.Color('#ff3fb4')

function lerpStops(p: number, out: { a: THREE.Color; b: THREE.Color; c: THREE.Color }) {
  let i = 0
  while (i < STOPS.length - 2 && p > STOPS[i + 1].p) i++
  const s0 = STOPS[i]
  const s1 = STOPS[i + 1]
  const t = THREE.MathUtils.clamp((p - s0.p) / (s1.p - s0.p), 0, 1)
  out.a.set(s0.a).lerp(new THREE.Color(s1.a), t)
  out.b.set(s0.b).lerp(new THREE.Color(s1.b), t)
  out.c.set(s0.c).lerp(new THREE.Color(s1.c), t)
}

function CameraRig({ light, reduced }: { light: boolean; reduced: boolean }) {
  const { camera, scene } = useThree()
  const smooth = useRef({ pos: new THREE.Vector3(0, 0.8, 7.4), look: new THREE.Vector3(0, 0.3, 0) })
  const tmp = useMemo(
    () => ({
      a: new THREE.Color(),
      b: new THREE.Color(),
      c: new THREE.Color(),
      fog: new THREE.Color(),
      pos: new THREE.Vector3(),
      look: new THREE.Vector3(),
    }),
    [],
  )

  useEffect(() => {
    const fogColor = light ? new THREE.Color('#dde8f2') : new THREE.Color('#050505')
    scene.fog = new THREE.FogExp2(fogColor.getHex(), light ? 0.05 : 0.042)
    return () => {
      scene.fog = null
    }
  }, [scene, light])

  useFrame((_, delta) => {
    const p = THREE.MathUtils.clamp(scrollBus.progress, 0, 1)

    // travel path: orbit the core while descending, then pull back for the portal
    const angle = p * Math.PI * 1.9
    const radius = 7.4 - Math.sin(p * Math.PI) * 2.1
    const height = 0.85 + Math.sin(p * Math.PI * 1.1) * 1.3 - p * 0.3

    tmp.pos.set(Math.sin(angle) * radius, height, Math.cos(angle) * radius)
    tmp.look.set(0, 0.25 + Math.max(0, p - 0.86) * 6, 0)

    // mouse parallax (skipped under reduced motion)
    if (!reduced) {
      tmp.pos.x += scrollBus.mx * 0.55
      tmp.pos.y += -scrollBus.my * 0.4
    }

    const damp = 1 - Math.pow(0.0001, delta)
    smooth.current.pos.lerp(tmp.pos, damp)
    smooth.current.look.lerp(tmp.look, damp)
    camera.position.copy(smooth.current.pos)
    camera.lookAt(smooth.current.look)

    // palette drive
    lerpStops(p, tmp)
    if (scrollBus.boost > 0) {
      tmp.a.lerp(BOOST_COLOR, scrollBus.boost * 0.7)
      tmp.c.lerp(BOOST_COLOR, scrollBus.boost * 0.5)
    }
    if (light) {
      // blueprint mode — deepen colors so they read on paper
      tmp.a.multiplyScalar(0.55)
      tmp.b.multiplyScalar(0.55)
      tmp.c.multiplyScalar(0.6)
    }
    palette.primary.copy(tmp.a)
    palette.secondary.copy(tmp.b)
    palette.tertiary.copy(tmp.c)
  })

  return null
}

function useThemeAttr() {
  const [light, setLight] = useState(
    () => document.documentElement.getAttribute('data-theme') === 'light',
  )
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setLight(document.documentElement.getAttribute('data-theme') === 'light'),
    )
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => obs.disconnect()
  }, [])
  return light
}

function useQuality(): SceneQuality {
  return useMemo(() => {
    const w = window.innerWidth
    const weak = (navigator.hardwareConcurrency ?? 8) <= 4
    if (w < 768 || weak) return { stars: 550, drift: 170, glyphs: 5 }
    if (w < 1200) return { stars: 950, drift: 300, glyphs: 7 }
    return { stars: 1400, drift: 420, glyphs: 9 }
  }, [])
}

export default function Scene() {
  const light = useThemeAttr()
  const q = useQuality()
  const reduced = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  return (
    <div className="fixed inset-0 z-canvas pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={reduced ? 'demand' : 'always'}
        camera={{ fov: 55, near: 0.1, far: 80, position: [0, 0.8, 7.4] }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <CameraRig light={light} reduced={reduced} />
        <Starfield count={q.stars} />
        <GridFloor />
        <HoloCore />
        <DriftParticles count={q.drift} />
        <GlyphField count={q.glyphs} />
      </Canvas>
    </div>
  )
}
