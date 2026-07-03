import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Shape() {
  const group = useRef<THREE.Group>(null!)
  const mesh = useRef<THREE.Mesh>(null!)
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05)
    mesh.current.rotation.x += d * 0.12
    mesh.current.rotation.y += d * 0.18
    // ease the whole group toward the pointer for a "looking at you" tilt
    const tx = pointer.current.y * 0.3
    const ty = pointer.current.x * 0.5
    group.current.rotation.x += (tx - group.current.rotation.x) * 0.04
    group.current.rotation.y += (ty - group.current.rotation.y) * 0.04
  })

  return (
    <group ref={group} position={[0.6, 0.2, 0]}>
      {/* glowing wireframe shell */}
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshStandardMaterial
          color="#21e6ff"
          wireframe
          roughness={0.25}
          metalness={0.7}
          emissive="#0a3a52"
          emissiveIntensity={0.6}
        />
      </mesh>
      {/* subtle solid core for depth */}
      <mesh scale={0.94}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#0a1120" transparent opacity={0.55} />
      </mesh>
    </group>
  )
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 45 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 4]} intensity={1.3} color="#39f0ff" />
      <pointLight position={[-4, -2, 2]} intensity={1.1} color="#22c55e" />
      <Shape />
    </Canvas>
  )
}
