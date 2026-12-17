import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sphere, MeshDistortMaterial, Environment, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { canUseWebGL, WebGLBoundary } from '../shared/SceneSafe.jsx'

const FALLBACK = <div style={{ width: '100%', height: '100%', background: 'radial-gradient(ellipse at 60% 40%, #c9a96e18 0%, #0a0a0f 70%)' }} />

const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function GoldOrb() {
  const mesh = useRef(null)
  useFrame((state) => {
    if (!mesh.current || REDUCED) return
    mesh.current.rotation.y = state.clock.elapsedTime * 0.18
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.15
  })

  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
      <Sphere ref={mesh} args={[1, 64, 64]}>
        <MeshDistortMaterial
          color="#c9a96e"
          metalness={0.95}
          roughness={0.08}
          distort={0.18}
          speed={1.5}
          envMapIntensity={2.5}
        />
      </Sphere>
    </Float>
  )
}

function RingGeometry() {
  const mesh = useRef(null)
  useFrame((state) => {
    if (!mesh.current || REDUCED) return
    mesh.current.rotation.x = state.clock.elapsedTime * 0.22
    mesh.current.rotation.z = state.clock.elapsedTime * 0.14
  })

  return (
    <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.8} position={[2.5, 0.5, -1]}>
      <mesh ref={mesh}>
        <torusGeometry args={[0.6, 0.12, 32, 100]} />
        <meshStandardMaterial
          color="#e8d5b7"
          metalness={0.98}
          roughness={0.05}
          envMapIntensity={3}
        />
      </mesh>
    </Float>
  )
}

function SmallOrbs() {
  const count = 12
  const positions = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2
      const r = 2.8 + Math.random() * 1.2
      return [Math.cos(angle) * r, (Math.random() - 0.5) * 2, Math.sin(angle) * r - 1]
    })
  }, [])

  return positions.map((pos, i) => (
    <Float key={i} speed={0.8 + i * 0.1} rotationIntensity={0.2} floatIntensity={0.4}>
      <mesh position={pos}>
        <sphereGeometry args={[0.04 + Math.random() * 0.06, 16, 16]} />
        <meshStandardMaterial
          color={i % 3 === 0 ? '#c9a96e' : i % 3 === 1 ? '#e8d5b7' : '#8b6914'}
          metalness={0.9}
          roughness={0.1}
          emissive={i % 3 === 0 ? '#c9a96e' : '#8b6914'}
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  ))
}

export default function AurelleScene() {
  if (!canUseWebGL()) return FALLBACK
  return (
    <WebGLBoundary fallback={FALLBACK}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={['#0a0a0f']} />
        <fog attach="fog" args={['#0a0a0f', 8, 20]} />

        <ambientLight intensity={0.2} />
        <pointLight position={[4, 4, 4]} intensity={2} color="#c9a96e" />
        <pointLight position={[-4, -2, 2]} intensity={1.5} color="#e8d5b7" />
        <spotLight position={[0, 6, 2]} intensity={3} color="#fff8e7" angle={0.4} penumbra={0.8} />

        <Stars radius={60} depth={40} count={800} factor={2} fade speed={0.3} />

        <GoldOrb />
        <RingGeometry />
        <SmallOrbs />

        <Environment preset="city" />
      </Canvas>
    </WebGLBoundary>
  )
}
