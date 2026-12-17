import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sphere, Environment, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { canUseWebGL, WebGLBoundary } from '../shared/SceneSafe.jsx'

const FALLBACK = <div style={{ width: '100%', height: '100%', background: 'radial-gradient(ellipse at 60% 40%, #d4854a18 0%, #1a0d08 70%)' }} />

const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function WineGlass() {
  const group = useRef(null)
  useFrame((state) => {
    if (!group.current || REDUCED) return
    group.current.rotation.y = state.clock.elapsedTime * 0.12
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.08
  })

  return (
    <Float speed={1.2} floatIntensity={0.5} rotationIntensity={0.2}>
      <group ref={group}>
        {/* Bowl */}
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.35, 0.15, 0.6, 32, 1, true]} />
          <meshPhysicalMaterial color="#8b1a1a" metalness={0.1} roughness={0.05} transmission={0.7} thickness={0.5} transparent opacity={0.6} />
        </mesh>
        {/* Stem */}
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.8, 16]} />
          <meshStandardMaterial color="#c8a882" metalness={0.3} roughness={0.3} />
        </mesh>
        {/* Base */}
        <mesh position={[0, -0.72, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.04, 32]} />
          <meshStandardMaterial color="#c8a882" metalness={0.3} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  )
}

function FloatingPlate() {
  const mesh = useRef(null)
  useFrame((state) => {
    if (!mesh.current || REDUCED) return
    mesh.current.rotation.z = state.clock.elapsedTime * 0.08
  })

  return (
    <Float speed={0.8} floatIntensity={0.4} position={[2.5, 0.2, -0.5]}>
      <mesh ref={mesh}>
        <cylinderGeometry args={[0.7, 0.7, 0.04, 48]} />
        <meshStandardMaterial color="#f5ede3" metalness={0.1} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#d4854a" metalness={0.2} roughness={0.5} />
      </mesh>
    </Float>
  )
}

function SteamParticles() {
  const count = 40
  const positions = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * 1.5,
      y: Math.random() * 2 - 0.5,
      z: (Math.random() - 0.5) * 1.5,
      speed: 0.3 + Math.random() * 0.5,
      size: 0.02 + Math.random() * 0.04,
    }))
  }, [])

  const ref = useRef(null)
  useFrame((state) => {
    if (!ref.current || REDUCED) return
    ref.current.children.forEach((mesh, i) => {
      mesh.position.y += positions[i].speed * 0.003
      mesh.material.opacity = Math.max(0, 1 - (mesh.position.y / 2))
      if (mesh.position.y > 2) mesh.position.y = -0.5
    })
  })

  return (
    <group ref={ref} position={[0, -0.2, 0]}>
      {positions.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <sphereGeometry args={[p.size, 8, 8]} />
          <meshStandardMaterial color="#f5ede3" transparent opacity={0.3} depthWrite={false} />
        </mesh>
      ))}
    </group>
  )
}

export default function SavoraScene() {
  if (!canUseWebGL()) return FALLBACK
  return (
    <WebGLBoundary fallback={FALLBACK}>
      <Canvas camera={{ position: [0, 0, 5], fov: 42 }} gl={{ antialias: true, alpha: true }} dpr={[1, 1.5]}>
        <color attach="background" args={['#1a0d08']} />
        <fog attach="fog" args={['#1a0d08', 10, 22]} />

        <ambientLight intensity={0.15} />
        <pointLight position={[3, 4, 3]} intensity={2.5} color="#d4854a" />
        <pointLight position={[-3, 2, 2]} intensity={1.8} color="#f2e4d3" />
        <spotLight position={[0, 6, 1]} intensity={4} color="#fff3e0" angle={0.35} penumbra={0.9} castShadow />

        <Stars radius={50} depth={30} count={500} factor={1.5} fade speed={0.2} />

        <WineGlass />
        <FloatingPlate />
        <SteamParticles />

        <Environment preset="apartment" />
      </Canvas>
    </WebGLBoundary>
  )
}
