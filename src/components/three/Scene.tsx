import { useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { boot } from '../../lib/boot'
import { scrollBus } from '../../lib/scrollBus'
import { across, Backdrop, Floor, Matter, Reactor, Stars, U } from './objects'

const { clamp, lerp } = THREE.MathUtils

// How each section is framed. On wide screens the object is placed off centre (x, y as a fraction of
// the screen) so the copy has its own side; on tall ones it sits above the copy, sized (w, h = its size
// in world units) to fit between the menu bar and the title: a band of the screen around tallY.
// `rest` is how bright it stays once the section's content has scrolled over it.
const VIEWS = {
  //          home  about skills project company time  systems code  mobile edu   contact
  azimuth: [0, -12, 8, 24, -32, -10, 18, -20, 34, -26, 0],
  height: [0.4, 0.4, 0.35, 1.1, 1.2, 0.7, 2.9, 0.4, 1, 1.7, 0.1],
  distance: [9.4, 7.8, 9, 9.4, 9.8, 8.6, 9.4, 9.2, 7.4, 8, 4.2],
  x: [0.7, 0.76, 0.7, 0.72, 0.76, 0.82, 0.78, 0.23, 0.71, 0.76, 0.5],
  y: [0.41, 0.46, 0.45, 0.44, 0.46, 0.48, 0.4, 0.46, 0.48, 0.46, 0.5],
  w: [4.7, 3.6, 5, 5.4, 4.6, 3, 3.2, 4.6, 4.8, 3.8, 3],
  h: [3.8, 4.1, 4.4, 3.2, 4.6, 3.8, 3.8, 3, 2.6, 2.6, 3.4],
  tallY: [0.29, 0.24, 0.245, 0.245, 0.245, 0.245, 0.245, 0.245, 0.245, 0.245, 0.42],
  band: [0.4, 0.4, 0.29, 0.29, 0.29, 0.29, 0.29, 0.29, 0.29, 0.29, 0.4],
  rest: [0.4, 0.4, 0.4, 0.06, 0.3, 0.6, 0.5, 0.5, 0.1, 0.35, 0.5],
}

/* ------------------------------------------------------------------ */
/* Theme: the world is painted with the page's own CSS variables        */
/* ------------------------------------------------------------------ */
const theme = {
  bg: new THREE.Color(),
  ink: new THREE.Color(),
  brand: new THREE.Color(),
  hot: new THREE.Color(),
  paper: 0,
}

function readTheme() {
  const root = document.documentElement
  const css = getComputedStyle(root)
  const read = (name: string, out: THREE.Color) => {
    const [h, s, l] = css.getPropertyValue(name).trim().split(/\s+/).map(parseFloat)
    out.setHSL(h / 360, s / 100, l / 100)
  }
  read('--bg', theme.bg)
  read('--ink', theme.ink)
  read('--brand', theme.brand)
  theme.paper = root.getAttribute('data-theme') === 'light' ? 1 : 0
  theme.hot.set(1, 1, 1).lerp(theme.brand, theme.paper)
}

/* ------------------------------------------------------------------ */
/* Tell every sheet of glass where the light is (see .glass in index.css) */
/* ------------------------------------------------------------------ */
function lightGlass(x: number, y: number) {
  const lit: [HTMLElement, number, number][] = []
  document.querySelectorAll<HTMLElement>('.glass, .glass-raised').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.bottom > -40 && r.top < window.innerHeight + 40) lit.push([el, x - r.left, y - r.top])
  })
  for (const [el, lx, ly] of lit) {
    el.style.setProperty('--lx', `${Math.round(lx)}px`)
    el.style.setProperty('--ly', `${Math.round(ly)}px`)
  }
}

function Rig({ reduced }: { reduced: boolean }) {
  const invalidate = useThree((s) => s.invalidate)
  const s = useRef({
    chapter: -1,
    held: 0,
    mx: 0,
    my: 0,
    shiftX: 0,
    // adaptive resolution
    frame: 1 / 60,
    settled: 0,
    // last light position sent to the page
    lx: -1e4,
    ly: -1e4,
    scroll: -1,
    tick: 0,
  }).current
  const v = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3() }), [])

  // before the first frame: with reduced motion that one frame is what people see
  useLayoutEffect(() => {
    readTheme()
    U.uBg.value.copy(theme.bg)
    U.uInk.value.copy(theme.ink)
    U.uBrand.value.copy(theme.brand)
    U.uHot.value.copy(theme.hot)
    U.uPaper.value = theme.paper
    const obs = new MutationObserver(() => {
      readTheme()
      invalidate()
    })
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-accent'] })
    scrollBus.wake = invalidate
    return () => {
      obs.disconnect()
      scrollBus.wake = () => {}
    }
  }, [invalidate])

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05)
    const ease = reduced ? 1 : 1 - Math.exp(-dt * 5)
    const camera = state.camera as THREE.PerspectiveCamera
    const { width, height } = state.size

    // time
    U.uBoost.value = lerp(U.uBoost.value, scrollBus.boost, ease)
    U.uTime.value = reduced ? 14 : U.uTime.value + dt * (1 + U.uBoost.value * 3)
    if (reduced) U.uIntro.value = 1
    else if (boot.done) U.uIntro.value = lerp(U.uIntro.value, 1, 1 - Math.exp(-dt * 1.9))

    // where we are in the page. Reduced motion cuts from object to object instead of morphing.
    const target = reduced ? Math.round(scrollBus.chapter) : scrollBus.chapter
    s.chapter = s.chapter < 0 ? target : lerp(s.chapter, target, ease)
    const c = clamp(s.chapter, 0, VIEWS.x.length - 1)
    U.uChapter.value = c
    U.uProgress.value = scrollBus.progress
    U.uPick.value = scrollBus.pick
    U.uLights.value = reduced
      ? scrollBus.lights
      : clamp(U.uLights.value + (scrollBus.lights ? dt : -dt) * 1.1, 0, 1)
    // turn the shorter way round
    const turn = (scrollBus.pick * Math.PI) / 3 - U.uSpin.value
    U.uSpin.value += Math.atan2(Math.sin(turn), Math.cos(turn)) * ease

    // theme
    U.uBg.value.lerp(theme.bg, ease)
    U.uInk.value.lerp(theme.ink, ease)
    U.uBrand.value.lerp(theme.brand, ease)
    U.uHot.value.lerp(theme.hot, ease)
    U.uPaper.value = lerp(U.uPaper.value, theme.paper, ease)

    // camera
    const mouse = !Number.isNaN(scrollBus.mx) && !reduced
    s.mx = lerp(s.mx, mouse ? scrollBus.mx : 0, ease * 0.6)
    s.my = lerp(s.my, mouse ? scrollBus.my : 0, ease * 0.6)
    const aspect = width / height
    const tall = clamp((1.15 - aspect) / 0.35, 0, 1)
    // on tall screens the copy always scrolls over the object, so it steps well back
    const rest = across(VIEWS.rest, c) * lerp(1, 0.3, tall)
    U.uFocus.value = lerp(U.uFocus.value, lerp(rest, 1, scrollBus.focus), ease)
    const az = (across(VIEWS.azimuth, c) * Math.PI) / 180 + s.mx * 0.07
    const half = Math.tan(((camera.fov / 2) * Math.PI) / 180)
    // distance at which the object fits a box, given as fractions of the screen
    const fit = (w: number, h: number) =>
      (Math.max(across(VIEWS.w, c) / (aspect * w), across(VIEWS.h, c) / h) / (2 * half)) * 1.04
    // a project page has its title on the left and its picture below: the object gets the corner
    s.held = lerp(s.held, scrollBus.hold === null ? 0 : 1, ease)
    const d = lerp(lerp(across(VIEWS.distance, c), fit(0.38, 0.4), s.held), fit(1, across(VIEWS.band, c)), tall)
    camera.position.set(Math.sin(az) * d, across(VIEWS.height, c) - s.my * 0.35, Math.cos(az) * d)
    camera.lookAt(0, 0, 0)
    const x = lerp(lerp(across(VIEWS.x, c), 0.78, s.held), 0.5, tall)
    const y = lerp(lerp(across(VIEWS.y, c), 0.33, s.held), across(VIEWS.tallY, c), tall)
    camera.setViewOffset(width, height, (0.5 - x) * width, (0.5 - y) * height, width, height)
    camera.updateMatrixWorld()

    U.uScale.value = ((height * state.viewport.dpr) / (2 * half)) * (1 + tall * 0.4)

    // the pointer, on the plane through the core that faces the camera
    if (mouse) {
      v.a.set(scrollBus.mx, -scrollBus.my, 0.5).unproject(camera).sub(camera.position)
      v.b.copy(camera.position).negate()
      v.a.multiplyScalar(v.b.lengthSq() / v.a.dot(v.b)).add(camera.position)
      U.uPointer.value.copy(v.a)
    }

    // light the glass: every third frame while the page or the light moves, and now and then
    // otherwise, for sheets that have just opened
    const lx = x * width
    const ly = y * height
    const moved = Math.abs(lx - s.lx) + Math.abs(ly - s.ly) > 3 || Math.abs(scrollBus.y - s.scroll) > 3
    s.tick++
    if (reduced || s.tick % (moved ? 3 : 12) === 0) {
      s.lx = lx
      s.ly = ly
      s.scroll = scrollBus.y
      lightGlass(lx, ly)
    }

    // hold the frame rate: step the resolution down on machines that cannot keep up
    if (!reduced && rawDelta < 0.2) {
      s.frame = lerp(s.frame, rawDelta, 0.04)
      s.settled += dt
      if (s.settled > 2.5 && s.frame > 1 / 44 && state.viewport.dpr > 0.7) {
        state.setDpr(state.viewport.dpr * 0.8)
        s.frame = 1 / 60
        s.settled = 0
      }
    }
  }, -1)

  return null
}

function useQuality() {
  return useMemo(() => {
    const small = window.innerWidth < 768
    const weak = (navigator.hardwareConcurrency ?? 8) <= 4
    // on tall screens the reflection would lie behind the copy
    const mirrored = window.innerWidth > window.innerHeight
    return small || weak ? { matter: 7168, stars: 420, mirrored } : { matter: 16384, stars: 900, mirrored }
  }, [])
}

export default function Scene() {
  const q = useQuality()
  const reduced = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-canvas" aria-hidden="true">
      {/* flat + linear: the shaders write display colours directly */}
      <Canvas
        flat
        linear
        dpr={[1, 1.75]}
        frameloop={reduced ? 'demand' : 'always'}
        camera={{ fov: 40, near: 0.1, far: 120 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <Rig reduced={reduced} />
        <Backdrop />
        <Stars count={q.stars} />
        {q.mirrored && <Reactor mirror />}
        <Matter count={q.matter} mirrored={q.mirrored} />
        <Floor />
        <Reactor />
      </Canvas>
    </div>
  )
}
