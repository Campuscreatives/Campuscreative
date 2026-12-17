import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { canUseWebGL, WebGLBoundary } from '../shared/SceneSafe.jsx'

const FALLBACK = <div style={{ width: '100%', height: '100%', background: 'radial-gradient(ellipse at 60% 40%, #0ea5e918 0%, #f0f7ff 70%)' }} />

const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function DNAHelix() {
  const group = useRef(null)
  const count = 20

  const points = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const t = (i / count) * Math.PI * 4
      const r = 0.6
      return {
        strand1: [Math.cos(t) * r, (i / count) * 4 - 2, Math.sin(t) * r],
        strand2: [Math.cos(t + Math.PI) * r, (i / count) * 4 - 2, Math.sin(t + Math.PI) * r],
        rung: i % 3 === 0,
      }
    })
  }, [])

  useFrame((state) => {
    if (!group.current || REDUCED) return
    group.current.rotation.y = state.clock.elapsedTime * 0.2
  })

  return (
    <group ref={group}>
      {points.map((p, i) => (
        <group key={i}>
          {/* Strand 1 sphere */}
          <mesh position={p.strand1}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color="#0ea5e9" metalness={0.3} roughness={0.3} emissive="#0ea5e9" emissiveIntensity={0.4} />
          </mesh>
          {/* Strand 2 sphere */}
          <mesh position={p.strand2}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color="#38bdf8" metalness={0.3} roughness={0.3} emissive="#38bdf8" emissiveIntensity={0.3} />
          </mesh>
          {/* Rung connecting strands */}
          {p.rung && (
            <mesh position={[0, p.strand1[1], 0]} rotation={[0, (i / count) * Math.PI * 4, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 1.2, 8]} rotation={[0, 0, Math.PI / 2]} />
              <meshStandardMaterial color="#bae6fd" metalness={0.1} roughness={0.5} transparent opacity={0.6} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  )
}

function PulsingRings() {
  const rings = useRef([])
  useFrame((state) => {
    if (REDUCED) return
    rings.current.forEach((ring, i) => {
      if (!ring) return
      const scale = 1 + Math.sin(state.clock.elapsedTime * 1.2 + i * 1.2) * 0.15
      ring.scale.setScalar(scale)
      ring.material.opacity = 0.15 + Math.sin(state.clock.elapsedTime * 1.2 + i * 1.2) * 0.1
    })
  })

  return [1.4, 2.0, 2.6].map((r, i) => (
    <mesh key={i} ref={el => rings.current[i] = el} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[r, r + 0.04, 64]} />
      <meshStandardMaterial color="#0ea5e9" transparent opacity={0.15} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  ))
}

export default function VitoraScene() {
  if (!canUseWebGL()) return FALLBACK
  return (
    <WebGLBoundary fallback={FALLBACK}>
      <Canvas camera={{ position: [0, 0, 6], fov: 42 }} gl={{ antialias: true, alpha: true }} dpr={[1, 1.5]}>
        <color attach="background" args={['#f0f7ff']} />

        <ambientLight intensity={0.6} />
        <pointLight position={[4, 4, 4]} intensity={2} color="#0ea5e9" />
        <pointLight position={[-3, 3, 3]} intensity={1.5} color="#38bdf8" />
        <spotLight position={[0, 8, 2]} intensity={3} color="#fff" angle={0.5} penumbra={0.8} />

        <Float speed={0.6} floatIntensity={0.3} rotationIntensity={0.1}>
          <DNAHelix />
        </Float>
        <PulsingRings />
      </Canvas>
    </WebGLBoundary>
  )
}
