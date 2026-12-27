import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { buildShapes, COLUMNS, SHAPES } from './shapes'

export const FLOOR = -2.15
/** The gate, the last object */
const LAST = SHAPES.length - 1
/** The plane the rings and their dust orbit in */
export const TILT = new THREE.Euler(0.2, 0, -0.34)

const FAR = new THREE.Vector3(99, 99, 0)

// One set of uniforms shared by every material, written once per frame by the rig in Scene.tsx.
export const U = {
  uTime: { value: 0 },
  /** 0..1 as the world assembles on first load */
  uIntro: { value: 0 },
  uChapter: { value: 0 },
  /** how far the object steps back for the copy in front of it: 1 = fully lit */
  uFocus: { value: 1 },
  uProgress: { value: 0 },
  uPick: { value: 0 },
  /** 0..1 as the lights in the office come on */
  uLights: { value: 0 },
  /** turn of the skill constellation, radians */
  uSpin: { value: 0 },
  uPointer: { value: FAR.clone() },
  /** px per world unit at distance 1 */
  uScale: { value: 1000 },
  uBoost: { value: 0 },
  uBg: { value: new THREE.Color() },
  uInk: { value: new THREE.Color() },
  uBrand: { value: new THREE.Color() },
  /** the hottest part of the light: white on dark, the accent itself on paper */
  uHot: { value: new THREE.Color() },
  /** 0 = dark theme, 1 = light theme */
  uPaper: { value: 0 },
  uTilt: {
    value: new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationFromEuler(TILT)),
  },
}

const COMMON = /* glsl */ `
  uniform float uTime, uIntro, uFocus, uPaper;
  uniform vec3 uBg, uInk, uBrand, uHot;

  // On dark, light adds up. On paper, the same shape is printed as ink.
  vec4 emit(vec3 c, float a) {
    a = mix(a, min(a, 1.), uPaper);
    return vec4(c * a, a * uPaper);
  }

  // Breaks up banding in the long dark gradients.
  float dither() {
    return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 128.;
  }

  // What shiny things reflect: the horizon, a soft box overhead and one to the left.
  float studio(vec3 d) {
    return exp(-abs(d.y - .03) * 22.) * .9
      + smoothstep(.7, .97, d.y) * .45
      + smoothstep(.84, .99, dot(d, normalize(vec3(-.72, .36, .6)))) * 1.1;
  }
`

function glsl(vertexShader: string, fragmentShader: string, extra: THREE.ShaderMaterialParameters = {}) {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader: COMMON + fragmentShader,
    transparent: true,
    premultipliedAlpha: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    ...extra,
    uniforms: { ...U, ...extra.uniforms },
  })
}

/* ------------------------------------------------------------------ */
/* Backdrop: the view out of the window. Light breaking along a horizon */
/* ------------------------------------------------------------------ */
export function Backdrop() {
  const material = useMemo(
    () =>
      glsl(
        /* glsl */ `
        varying vec3 vDir;
        void main() {
          vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1., 1.);
          vDir = inverse(mat3(viewMatrix)) * (v.xyz / v.w);
          gl_Position = vec4(position.xy, 1., 1.);
        }`,
        /* glsl */ `
        uniform float uChapter;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          // the light always sits behind the core, so it follows the camera round
          float az = max(dot(normalize(d.xz), normalize(-cameraPosition.xz)), 0.);
          float h = abs(d.y);
          float edge = exp(-h * 230.) * pow(az, 30.);
          // the bright line steps back when there is copy in front of it
          edge *= uFocus * (1. - .85 * smoothstep(${LAST - 0.7}, ${LAST}., uChapter));
          float low = exp(-h * 20.) * pow(az, 12.);
          float air = exp(-h * 5.) * pow(az, 4.);
          vec3 dark = uBg + uInk * (edge * .7 + low * .15 + air * .04) + uBrand * (edge * .12 + low * .025);
          vec3 paper = uBg * (.955 + air * .05) + (uBrand - uBg) * (edge * .3 + low * .07);
          gl_FragColor = vec4(mix(dark * mix(.4, 1., uIntro), paper, uPaper) + dither(), 1.);
        }`,
        { transparent: false, premultipliedAlpha: false, depthTest: false },
      ),
    [],
  )
  return (
    <mesh material={material} frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  )
}

/* ------------------------------------------------------------------ */
/* Stars                                                               */
/* ------------------------------------------------------------------ */
export function Stars({ count }: { count: number }) {
  const [geometry, material] = useMemo(() => {
    const p = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const up = Math.pow(Math.random(), 1.4)
      const q = Math.sqrt(1 - up * up)
      p.set([Math.cos(a) * q * 40, up * 40, Math.sin(a) * q * 40], i * 3)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(p, 3))
    const m = glsl(
      /* glsl */ `
      uniform float uTime, uScale;
      varying float vA;
      void main() {
        float s = fract(sin(dot(position, vec3(12.98, 78.23, 37.72))) * 43758.5);
        vec4 mv = viewMatrix * vec4(position + cameraPosition, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = max(1.2, uScale * mix(.03, .1, s * s) / 40.);
        vA = mix(.16, .62, s * s) * (.75 + .25 * sin(uTime * (.4 + s) + s * 40.));
      }`,
      /* glsl */ `
      varying float vA;
      void main() {
        float a = smoothstep(1., .2, length(gl_PointCoord - .5) * 2.) * vA * mix(1., .4, uPaper);
        gl_FragColor = emit(uInk, a * uIntro);
      }`,
    )
    return [g, m]
  }, [count])
  return <points geometry={geometry} material={material} frustumCulled={false} renderOrder={-9} />
}

/* ------------------------------------------------------------------ */
/* Floor: dark glass with a faint grid. It covers the mirrored world    */
/* below it, which is what makes it look polished.                      */
/* ------------------------------------------------------------------ */
export function Floor() {
  const material = useMemo(
    () =>
      glsl(
        /* glsl */ `
        varying vec3 vW;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.);
          vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
        /* glsl */ `
        varying vec3 vW;
        void main() {
          float d = length(vW.xz);
          vec2 q = vW.xz * .5;
          vec2 g = abs(fract(q - .5) - .5) / fwidth(q);
          float line = 1. - min(min(g.x, g.y), 1.);
          float near = exp(-d * .13);
          float pool = exp(-d * d * .16);
          float wave = smoothstep(1.6, 0., abs(d - mod(uTime * 2.2, 36.)));
          vec3 v = normalize(cameraPosition - vW);
          float cover = mix(.92, .55, pow(1. - v.y, 3.)) * smoothstep(36., 7., d);
          vec3 c = uBg + (uInk - uBg) * exp(-d * d * .05) * .012 + (uBrand - uBg) * pool * .05;
          c += (uInk - uBg) * line * near * (.09 + wave * .22);
          gl_FragColor = vec4(c + dither(), cover);
        }`,
        { premultipliedAlpha: false },
      ),
    [],
  )
  return (
    <mesh material={material} rotation-x={-Math.PI / 2} position-y={FLOOR} renderOrder={-4}>
      <planeGeometry args={[90, 90]} />
    </mesh>
  )
}

/* ------------------------------------------------------------------ */
/* Reactor: nucleus in a crystal, a dark glass shell, machined rings    */
/* ------------------------------------------------------------------ */
/** Unshared vertices plus barycentrics, so the shader can draw facet edges. */
function faceted(source: THREE.BufferGeometry) {
  const g = source.index ? source.toNonIndexed() : source
  const n = g.attributes.position.count
  const b = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) b[i * 3 + (i % 3)] = 1
  g.setAttribute('aBary', new THREE.BufferAttribute(b, 3))
  return g
}

/** A ring with a rectangular section, lying in XZ. */
function band(inner: number, outer: number, thick: number) {
  const h = thick / 2
  const c = thick * 0.22 // small bevel, so the edges catch light
  const profile = [
    [inner, -h + c],
    [inner, h - c],
    [inner + c, h],
    [outer - c, h],
    [outer, h - c],
    [outer, -h + c],
    [outer - c, -h],
    [inner + c, -h],
    [inner, -h + c],
  ].map(([x, y]) => new THREE.Vector2(x, y))
  return faceted(new THREE.LatheGeometry(profile, 192))
}

const WORLD_VERTEX = /* glsl */ `
  attribute vec3 aBary;
  varying vec3 vB, vW, vP;
  void main() {
    vB = aBary;
    vP = position;
    vec4 w = modelMatrix * vec4(position, 1.);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`

/** Flat facets that bend the view behind them. `body` is how much the glass darkens what it covers. */
function glassMaterial(uY: { value: number }, side: THREE.Side, body: number, edge: number, ior: number) {
  return glsl(
    WORLD_VERTEX,
    /* glsl */ `
    uniform float uY, uBody, uEdge, uIor;
    varying vec3 vB, vW, vP;
    void main() {
      vec3 v = normalize(cameraPosition - vW);
      vec3 n = normalize(cross(dFdx(vW), dFdy(vW)));
      n *= sign(dot(n, v));
      vec3 core = vec3(0., uY, 0.);
      float fres = pow(1. - dot(n, v), 4.);
      // each facet holds its own displaced image of the nucleus
      float miss = length(cross(refract(-v, n, uIor), vW - core));
      float seen = exp(-miss * miss * 26.);
      float halo = exp(-miss * miss * 3.2);
      float shine = studio(reflect(-v, n));
      vec3 b = vB / fwidth(vB);
      float near = min(min(b.x, b.y), b.z);
      float line = (1. - smoothstep(.25, 1.35, near)) * uEdge;
      // edges are lit from inside, and by the studio where they face it
      float lit = .28 + shine * .8 + halo * .5;
      vec3 c = uInk * (line * lit + shine * .20 + fres * .22) + uBrand * (seen * .55 + halo * .10) + uHot * seen * seen * .5;
      vec3 ink = mix(uInk, uBrand, clamp((seen + halo * .5) / (seen + halo * .5 + line + .15), 0., 1.));
      float cover = clamp(line * .55 + shine * .08 + seen * .55 + halo * .12 + fres * .14, 0., 1.);
      gl_FragColor = mix(vec4(c, uBody), vec4(ink * cover, cover), uPaper);
    }`,
    { side, uniforms: { uY, uBody: { value: body }, uEdge: { value: edge }, uIor: { value: ior } } },
  )
}

/** Dark machined metal. `ticks` engraves a dial on the flat faces, with a gauge showing scroll progress. */
function metalMaterial(uY: { value: number }, inner = 0, outer = 0, ticks = 0) {
  return glsl(
    WORLD_VERTEX,
    /* glsl */ `
    uniform float uY, uIn, uOut, uTicks, uProgress;
    varying vec3 vB, vW, vP;
    void main() {
      vec3 v = normalize(cameraPosition - vW);
      vec3 n = normalize(cross(dFdx(vW), dFdy(vW)));
      n *= sign(dot(n, v));
      vec3 to = vec3(0., uY, 0.) - vW;
      float warm = max(dot(n, normalize(to)), 0.) / (.5 + dot(to, to) * .5);
      float shine = studio(reflect(-v, n));
      float fres = pow(1. - max(dot(n, v), 0.), 4.);
      vec3 c = mix(uInk * (.03 + shine * .5 + fres * .22), mix(uInk, vec3(1.), .1 + shine * .55), uPaper) + uBrand * warm * .7;
      if (uTicks > 0.) {
        float r = length(vP.xz);
        float turn = fract(atan(vP.x, vP.z) / 6.2831853);
        float px = fwidth(r);
        float k = turn * uTicks;
        float off = abs(fract(k + .5) - .5) / uTicks * 6.2831853 * r;
        float major = step(mod(floor(k + .5), 10.), .5);
        float u = (r - uIn) / (uOut - uIn);
        float tick = (1. - smoothstep(.004, .004 + px * 1.2, off)) * step(mix(.66, .42, major), u) * step(u, .9);
        float groove = smoothstep(.13, .15, u) * (1. - smoothstep(.24, .26, u));
        float on = groove * step(turn, uProgress);
        vec3 mark = mix(uInk, vec3(1.), uPaper);
        c = mix(c, mark * mix(.45, .95, major), tick);
        c = mix(c, uBg, groove * .8);
        c = mix(c, uBrand, on);
      }
      gl_FragColor = vec4(c * uIntro, 1.);
    }`,
    {
      transparent: false,
      premultipliedAlpha: false,
      depthWrite: true,
      uniforms: { uY, uIn: { value: inner }, uOut: { value: outer }, uTicks: { value: ticks } },
    },
  )
}

/** Size of the nucleus in each chapter: it stays lit inside whatever the matter becomes. */
const NUCLEUS = [1, 0.45, 0.8, 0.45, 0.45, 0.4, 0.45, 0.45, 0.35, 0.45, 0.001]

export const across = (table: number[], c: number) => {
  const i = Math.min(Math.floor(c), table.length - 2)
  return THREE.MathUtils.lerp(table[i], table[i + 1], THREE.MathUtils.smoothstep(c - i, 0, 1))
}

const home = new THREE.Quaternion().setFromEuler(TILT)
const facing = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0))

export function Reactor({ mirror = false }: { mirror?: boolean }) {
  const shell = useRef<THREE.Group>(null)
  const crystal = useRef<THREE.Group>(null)
  const rings = useRef<THREE.Group>(null)
  const dial = useRef<THREE.Mesh>(null)
  const gimbal = useRef<THREE.Mesh>(null)
  const hoop = useRef<THREE.Group>(null)
  const nucleus = useRef<THREE.Mesh>(null)

  const m = useMemo(() => {
    const uY = { value: mirror ? FLOOR * 2 : 0 }
    const core = glsl(
      /* glsl */ `
      varying vec3 vN, vV, vL;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.);
        vL = position;
        vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(cameraPosition - w.xyz);
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
      /* glsl */ `
      varying vec3 vN, vV, vL;
      void main() {
        float nv = abs(dot(normalize(vN), normalize(vV)));
        gl_FragColor = emit(mix(uBrand, uHot, smoothstep(.25, .8, nv)), smoothstep(0., .5, nv) * uIntro * uFocus);
      }`,
    )
    const glow = glsl(
      /* glsl */ `
      varying vec2 vP;
      void main() {
        vP = position.xy;
        float s = length(modelMatrix[0].xyz);
        vec4 mv = viewMatrix * modelMatrix * vec4(0., 0., 0., 1.);
        mv.xy += position.xy * s * 5.;
        gl_Position = projectionMatrix * mv;
      }`,
      /* glsl */ `
      varying vec2 vP;
      void main() {
        float r = length(vP);
        float g = exp(-r * 13.) * .5 + exp(-r * 4.6) * .09;
        g += exp(-abs(vP.y) * 150.) * exp(-abs(vP.x) * 4.) * .3;
        g *= smoothstep(1., .5, r) * (.92 + .08 * sin(uTime * 1.6)) * uIntro * uFocus;
        gl_FragColor = emit(uBrand, max(g * mix(1., .5, uPaper) + dither() * step(r, .9), 0.));
      }`,
      { depthTest: false },
    )
    return {
      core,
      glow,
      back: glassMaterial(uY, THREE.BackSide, 0.1, 0.45, 0.8),
      front: glassMaterial(uY, THREE.FrontSide, 0.16, 0.9, 0.72),
      crystalBack: glassMaterial(uY, THREE.BackSide, 0, 0.5, 0.75),
      crystalFront: glassMaterial(uY, THREE.FrontSide, 0, 0.8, 0.6),
      dialMetal: metalMaterial(uY, 1.8, 2.12, 120),
      metal: metalMaterial(uY),
      ico: faceted(new THREE.IcosahedronGeometry(1.4, 1)),
      gem: faceted(new THREE.IcosahedronGeometry(0.62, 0)),
      dialRing: band(1.8, 2.12, 0.07),
      gimbalRing: band(2.3, 2.36, 0.14),
      hoopRing: band(2.62, 2.66, 0.04),
      pod: faceted(new THREE.BoxGeometry(0.1, 0.16, 0.26)),
    }
  }, [mirror])

  useFrame(() => {
    const t = U.uTime.value
    const c = U.uChapter.value
    const { smoothstep, lerp } = THREE.MathUtils
    const intro = U.uIntro.value
    const open = (1 - smoothstep(c, 0, 0.8)) * lerp(0.6, 1, intro)
    const gate = smoothstep(c, LAST - 0.8, LAST)

    // the mirrored copy flips front and back faces, which only swaps two very similar glass passes
    shell.current!.visible = open > 0.001
    shell.current!.scale.setScalar(Math.max(open, 1e-4))
    shell.current!.rotation.set(t * 0.05, t * 0.11, 0)
    crystal.current!.rotation.set(-t * 0.16, -t * 0.23, 0)

    const size = open + gate * 0.78
    rings.current!.visible = size > 0.001
    rings.current!.scale.setScalar(Math.max(size, 1e-4))
    rings.current!.quaternion.slerpQuaternions(home, facing, gate)
    dial.current!.rotation.y = -t * 0.04 + (1 - intro) * 2
    gimbal.current!.rotation.x = (1 - gate) * (0.5 + Math.sin(t * 0.17) * 0.35 + (1 - intro) * 3)
    gimbal.current!.rotation.z = (1 - gate) * (t * 0.09)
    hoop.current!.rotation.y = t * 0.22

    const pulse = 1 + Math.sin(t * 1.6) * 0.04
    nucleus.current!.scale.setScalar(Math.max(0.001, across(NUCLEUS, c) * lerp(0.1, 1, intro) * pulse))
  })

  const o = mirror ? -8 : 2
  return (
    <group position-y={mirror ? FLOOR * 2 : 0} scale-y={mirror ? -1 : 1}>
      <mesh ref={nucleus} material={m.core} renderOrder={o + 2}>
        <sphereGeometry args={[0.19, 32, 24]} />
        <mesh material={m.glow} renderOrder={o + 5} frustumCulled={false}>
          <planeGeometry args={[2, 2]} />
        </mesh>
      </mesh>
      <group ref={shell}>
        <mesh geometry={m.ico} material={m.back} renderOrder={o} />
        <group ref={crystal}>
          <mesh geometry={m.gem} material={m.crystalBack} renderOrder={o + 1} />
          <mesh geometry={m.gem} material={m.crystalFront} renderOrder={o + 3} />
        </group>
        <mesh geometry={m.ico} material={m.front} renderOrder={o + 4} />
      </group>
      <group ref={rings}>
        <mesh ref={dial} geometry={m.dialRing} material={m.dialMetal} renderOrder={o} />
        <mesh ref={gimbal} geometry={m.gimbalRing} material={m.metal} renderOrder={o} />
        <group ref={hoop}>
          <mesh geometry={m.hoopRing} material={m.metal} renderOrder={o} />
          {[0, 2.2, 4.1].map((a) => (
            <mesh
              key={a}
              geometry={m.pod}
              material={m.metal}
              position={[Math.sin(a) * 2.64, 0, Math.cos(a) * 2.64]}
              rotation-y={a + Math.PI / 2}
              renderOrder={o}
            />
          ))}
        </group>
      </group>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Matter: one particle field that becomes a different object per section */
/* ------------------------------------------------------------------ */
const MATTER_VERTEX = /* glsl */ `
  uniform sampler2D uShapes;
  uniform mat3 uTilt;
  uniform float uTime, uIntro, uChapter, uFocus, uPick, uLights, uSpin, uScale, uBoost, uMirror;
  uniform int uCount;
  uniform vec3 uInk, uBrand, uPointer;
  varying vec4 vC;

  mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

  vec4 shape(int k) {
    int i = k * uCount + gl_VertexID;
    return texelFetch(uShapes, ivec2(i % ${COLUMNS}, i / ${COLUMNS}), 0);
  }

  // How an object is held. The first and last ones spin; the rest sway so their depth reads.
  vec3 pose(int k, vec3 p) {
    if (k == 0) {
      p.xz = rot(uTime * .5 / (.5 + dot(p.xz, p.xz) * .2)) * p.xz;
      return uTilt * p;
    }
    if (k == 2) p.xy = rot(-uSpin) * p.xy;
    if (k == ${LAST}) p.xy = rot(-uTime * .1) * p.xy;
    else p.xz = rot(sin(uTime * .23) * .28) * p.xz;
    return p;
  }

  // Accent carried by a point; 2 + n means "lit when skill group n is selected", -1 an office window:
  // those come on floor by floor.
  float accent(vec4 p) {
    if (p.w < 0.) return smoothstep(0., .15, uLights * 1.15 - (p.y + 2.1) / 4.);
    return p.w < 1.5 ? p.w : step(abs(p.w - 2. - uPick), .5);
  }

  void main() {
    vec3 seed = position;
    int k = int(floor(uChapter));
    int n = min(k + 1, ${LAST});
    // every particle leaves in its own time
    float e = smoothstep(0., 1., clamp((uChapter - float(k)) * 1.7 - seed.y * .7, 0., 1.));
    vec4 A = shape(k), B = shape(n);
    vec3 p = mix(pose(k, A.xyz), pose(n, B.xyz), e);
    float hue = mix(accent(A), accent(B), e);

    // in transit it behaves like smoke; at rest it only breathes
    float loose = e * (1. - e) * 4. + uBoost * .22;
    vec3 q = p * 1.15 + uTime * .22;
    p += (vec3(sin(q.y) + cos(q.z * 1.3), sin(q.z * 1.2) + cos(q.x), sin(q.x * 1.1) + cos(q.y * 1.4)) * .55
      + (seed - .5) * .9) * loose;
    p += sin(uTime * (.6 + seed) + seed * 40.) * .008;
    p *= 1. + (1. - uIntro) * (1. + seed.y * 3.);

    // the pointer pushes matter aside
    vec3 d = p - uPointer;
    d.z *= .5;
    p += normalize(d + 1e-4) * exp(-dot(d, d) * 3.2) * .34;

    // a slow scan line through every object except the two that spin
    float held = smoothstep(.6, 1., uChapter) * (1. - smoothstep(${LAST - 0.8}, ${LAST - 0.3}, uChapter));
    float scan = p.y - mix(-3., 3.6, fract(uTime * .1));
    hue = max(hue, exp(-scan * scan * 90.) * held);

    float above = step(${FLOOR.toFixed(2)}, p.y);
    if (uMirror > .5) p.y = ${(FLOOR * 2).toFixed(2)} - p.y;
    vec4 mv = viewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mv;

    float size = mix(.011, .027, seed.z * seed.z) * (1. + hue * .25);
    float px = uScale * size / -mv.z;
    gl_PointSize = clamp(px, 1.4, uScale * .0032);
    float lit = .34 + .9 * exp(-length(p) * .26);
    lit *= smoothstep(1.5, 5., -mv.z);
    float haze = exp(-max(-mv.z - 8., 0.) * .07);
    vC.rgb = mix(uInk, uBrand, hue);
    vC.a = min(px / 1.4, 1.) * lit * haze * above * uFocus * uIntro * mix(.62, 1., hue);
  }
`

export function Matter({ count, mirrored }: { count: number; mirrored: boolean }) {
  const { geometry, front, back } = useMemo(() => {
    const shapes = new THREE.DataTexture(
      buildShapes(count),
      COLUMNS,
      (count * SHAPES.length) / COLUMNS,
      THREE.RGBAFormat,
      THREE.FloatType,
    )
    shapes.needsUpdate = true
    // positions live in the texture; this attribute is three random numbers per particle
    const seeds = Float32Array.from({ length: count * 3 }, Math.random)
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(seeds, 3))
    const make = (mirror: number) =>
      glsl(
        MATTER_VERTEX,
        /* glsl */ `
        varying vec4 vC;
        void main() {
          float a = smoothstep(1., .3, length(gl_PointCoord - .5) * 2.) * vC.a;
          if (a < .004) discard;
          gl_FragColor = emit(vC.rgb, a);
        }`,
        { uniforms: { uShapes: { value: shapes }, uCount: { value: count }, uMirror: { value: mirror } } },
      )
    return { geometry: g, front: make(0), back: make(1) }
  }, [count])

  return (
    <>
      {mirrored && <points geometry={geometry} material={back} frustumCulled={false} renderOrder={-6} />}
      <points geometry={geometry} material={front} frustumCulled={false} renderOrder={1} />
    </>
  )
}
