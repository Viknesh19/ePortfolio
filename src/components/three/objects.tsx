import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollBus } from '../../lib/scrollBus'

export type SceneQuality = { stars: number; drift: number; glyphs: number }

/* ------------------------------------------------------------------ */
/* Shared palette refs — mutated per-frame by the rig for theme/section */
/* ------------------------------------------------------------------ */
export const palette = {
  primary: new THREE.Color('#22d9ff'),
  secondary: new THREE.Color('#5b8cff'),
  tertiary: new THREE.Color('#b26bff'),
}

/* ------------------------------------------------------------------ */
/* Starfield — two parallax shells of points                           */
/* ------------------------------------------------------------------ */
export function Starfield({ count }: { count: number }) {
  const group = useRef<THREE.Group>(null)

  const [near, far] = useMemo(() => {
    const make = (n: number, rMin: number, rMax: number) => {
      const pos = new Float32Array(n * 3)
      for (let i = 0; i < n; i++) {
        const r = rMin + Math.random() * (rMax - rMin)
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
        pos[i * 3 + 1] = r * Math.cos(phi) * 0.6
        pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
      }
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      return g
    }
    return [make(Math.floor(count * 0.55), 14, 26), make(Math.floor(count * 0.45), 26, 44)]
  }, [count])

  const matNear = useRef<THREE.PointsMaterial>(null)
  const matFar = useRef<THREE.PointsMaterial>(null)

  useFrame((_, delta) => {
    if (!group.current) return
    const speed = 0.008 + scrollBus.boost * 0.05
    group.current.rotation.y += delta * speed
    if (matNear.current) matNear.current.color.copy(palette.primary)
    if (matFar.current) matFar.current.color.copy(palette.secondary)
  })

  return (
    <group ref={group}>
      <points geometry={near}>
        <pointsMaterial
          ref={matNear}
          size={0.05}
          sizeAttenuation
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points geometry={far}>
        <pointsMaterial
          ref={matFar}
          size={0.035}
          sizeAttenuation
          transparent
          opacity={0.5}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* GridFloor — shader grid with radial fade + outward pulse            */
/* ------------------------------------------------------------------ */
const gridVertex = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`
const gridFragment = /* glsl */ `
  varying vec3 vWorld;
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uOpacity;
  void main() {
    vec2 coord = vWorld.xz * 0.5;
    vec2 g = abs(fract(coord) - 0.5) / fwidth(coord);
    float line = 1.0 - min(min(g.x, g.y), 1.0);
    float dist = length(vWorld.xz);
    float fade = 1.0 - smoothstep(6.0, 40.0, dist);
    float ring = abs(dist - mod(uTime * 5.0, 44.0));
    float pulse = smoothstep(1.6, 0.0, ring) * 0.7;
    float a = (line * 0.5 + pulse * line) * fade * uOpacity;
    if (a < 0.003) discard;
    gl_FragColor = vec4(uColor, a);
  }
`

export function GridFloor() {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color('#22d9ff') },
      uTime: { value: 0 },
      uOpacity: { value: 0.55 },
    }),
    [],
  )

  useFrame((state) => {
    if (!mat.current) return
    mat.current.uniforms.uTime.value = state.clock.elapsedTime * (1 + scrollBus.boost * 2)
    ;(mat.current.uniforms.uColor.value as THREE.Color).copy(palette.primary)
  })

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]}>
      <planeGeometry args={[90, 90]} />
      <shaderMaterial
        ref={mat}
        vertexShader={gridVertex}
        fragmentShader={gridFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  )
}

/* ------------------------------------------------------------------ */
/* Glow sprite texture (fake bloom)                                    */
/* ------------------------------------------------------------------ */
function makeGlowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const ctx = c.getContext('2d')!
  const grd = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  grd.addColorStop(0, 'rgba(255,255,255,0.9)')
  grd.addColorStop(0.25, 'rgba(255,255,255,0.35)')
  grd.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = grd
  ctx.fillRect(0, 0, 128, 128)
  const tex = new THREE.CanvasTexture(c)
  tex.needsUpdate = true
  return tex
}

/* ------------------------------------------------------------------ */
/* HoloCore — the reactor: wireframe shells, rings, satellites, glow   */
/* ------------------------------------------------------------------ */
export function HoloCore() {
  const group = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Mesh>(null)
  const mid = useRef<THREE.Mesh>(null)
  const ringA = useRef<THREE.Mesh>(null)
  const ringB = useRef<THREE.Mesh>(null)
  const sats = useRef<THREE.Group>(null)
  const glowMat = useRef<THREE.SpriteMaterial>(null)
  const innerMat = useRef<THREE.MeshBasicMaterial>(null)
  const midMat = useRef<THREE.MeshBasicMaterial>(null)
  const ringMatA = useRef<THREE.MeshBasicMaterial>(null)
  const ringMatB = useRef<THREE.MeshBasicMaterial>(null)

  const glowTex = useMemo(makeGlowTexture, [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const boost = 1 + scrollBus.boost * 3
    if (inner.current) {
      inner.current.rotation.y += delta * 0.25 * boost
      inner.current.rotation.x += delta * 0.1 * boost
      const s = 1 + Math.sin(t * 1.6) * 0.04
      inner.current.scale.setScalar(s)
    }
    if (mid.current) {
      mid.current.rotation.y -= delta * 0.12 * boost
      mid.current.rotation.z += delta * 0.07 * boost
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.3 * boost
    if (ringB.current) ringB.current.rotation.z -= delta * 0.22 * boost
    if (sats.current) sats.current.rotation.y += delta * 0.45 * boost

    // portal expansion near the end of the scroll (contact)
    const portal = Math.max(0, (scrollBus.progress - 0.86) / 0.14)
    const ringScale = 1 + portal * 2.4
    if (ringA.current) ringA.current.scale.setScalar(ringScale)
    if (ringB.current) ringB.current.scale.setScalar(1 + portal * 3.2)

    if (innerMat.current) innerMat.current.color.copy(palette.primary)
    if (midMat.current) midMat.current.color.copy(palette.secondary)
    if (ringMatA.current) ringMatA.current.color.copy(palette.primary)
    if (ringMatB.current) ringMatB.current.color.copy(palette.tertiary)
    if (glowMat.current) {
      glowMat.current.color.copy(palette.primary)
      glowMat.current.opacity = 0.5 + Math.sin(t * 1.6) * 0.12 + portal * 0.3
    }
  })

  return (
    <group ref={group} position={[0, 0.2, 0]}>
      {/* fake bloom */}
      <sprite scale={[7, 7, 1]}>
        <spriteMaterial
          ref={glowMat}
          map={glowTex}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      <mesh ref={inner}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial ref={innerMat} wireframe transparent opacity={0.9} />
      </mesh>

      <mesh ref={mid}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial ref={midMat} wireframe transparent opacity={0.28} />
      </mesh>

      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.4, 0.012, 8, 96]} />
        <meshBasicMaterial ref={ringMatA} transparent opacity={0.6} />
      </mesh>

      <mesh ref={ringB} rotation={[Math.PI / 1.7, 0.4, 0]}>
        <torusGeometry args={[3.1, 0.008, 8, 96]} />
        <meshBasicMaterial ref={ringMatB} transparent opacity={0.45} />
      </mesh>

      <group ref={sats}>
        {[0, 1, 2].map((i) => {
          const angle = (i / 3) * Math.PI * 2
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 2.4, Math.sin(angle * 2) * 0.4, Math.sin(angle) * 2.4]}
            >
              <octahedronGeometry args={[0.12, 0]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
            </mesh>
          )
        })}
      </group>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* DriftParticles — ambient dust with per-vertex palette colors        */
/* ------------------------------------------------------------------ */
export function DriftParticles({ count }: { count: number }) {
  const geom = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const c0 = new THREE.Color('#22d9ff')
    const c1 = new THREE.Color('#5b8cff')
    const c2 = new THREE.Color('#b26bff')
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 24
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14
      pos[i * 3 + 2] = (Math.random() - 0.5) * 24
      const c = [c0, c1, c2][Math.floor(Math.random() * 3)]
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.BufferAttribute(col, 3))
    return g
  }, [count])

  const pts = useRef<THREE.Points>(null)

  useFrame((_, delta) => {
    if (!pts.current) return
    const arr = pts.current.geometry.attributes.position.array as Float32Array
    const speed = delta * (0.25 + Math.min(Math.abs(scrollBus.velocity) * 0.02, 1.4) + scrollBus.boost * 2)
    for (let i = 1; i < arr.length; i += 3) {
      arr[i] += speed * 0.35
      if (arr[i] > 7) arr[i] = -7
    }
    pts.current.geometry.attributes.position.needsUpdate = true
    pts.current.rotation.y += delta * 0.01
  })

  return (
    <points ref={pts} geometry={geom}>
      <pointsMaterial
        size={0.045}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ------------------------------------------------------------------ */
/* GlyphField — faint floating planes of code text                     */
/* ------------------------------------------------------------------ */
const GLYPH_LINES = [
  'def extract(path: str) -> dict:',
  'SELECT name, SUM(total) FROM invoices',
  'await fetch("/api/invoices")',
  'Future<void> scheduleReminder(v)',
  'res.status === 401 && refresh()',
  'cv2.adaptiveThreshold(gray, 255)',
  'ORDER BY revenue DESC LIMIT 5;',
  'Authorization: Bearer <jwt>',
]

function makeGlyphTexture() {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 512
  const ctx = c.getContext('2d')!
  ctx.clearRect(0, 0, 512, 512)
  ctx.font = '18px "JetBrains Mono", monospace'
  for (let i = 0; i < 14; i++) {
    const line = GLYPH_LINES[i % GLYPH_LINES.length]
    const alpha = 0.25 + Math.random() * 0.5
    ctx.fillStyle = `rgba(120, 235, 255, ${alpha})`
    ctx.fillText(line, 10 + Math.random() * 60, 30 + i * 34)
  }
  const tex = new THREE.CanvasTexture(c)
  tex.needsUpdate = true
  return tex
}

export function GlyphField({ count }: { count: number }) {
  const tex = useMemo(makeGlyphTexture, [])
  const group = useRef<THREE.Group>(null)

  const placements = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        pos: [
          Math.sin((i / count) * Math.PI * 2) * (5 + (i % 3) * 2.4),
          (Math.random() - 0.4) * 5,
          Math.cos((i / count) * Math.PI * 2) * (5 + (i % 4) * 2),
        ] as [number, number, number],
        rotY: Math.random() * Math.PI * 2,
        scale: 2.2 + Math.random() * 1.8,
      })),
    [count],
  )

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.children.forEach((child, i) => {
      child.position.y = placements[i].pos[1] + Math.sin(t * 0.4 + i * 1.7) * 0.35
    })
  })

  return (
    <group ref={group}>
      {placements.map((p, i) => (
        <mesh key={i} position={p.pos} rotation={[0, p.rotY, 0]} scale={p.scale}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={tex}
            transparent
            opacity={0.16}
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  )
}
