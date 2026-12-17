import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sphere } from '@react-three/drei'
import * as THREE from 'three'
import { canUseWebGL, WebGLBoundary } from '../shared/SceneSafe.jsx'

const FALLBACK = <div style={{ width: '100%', height: '100%', background: 'radial-gradient(ellipse at 60% 40%, #f59e0b18 0%, #09090f 70%)' }} />

const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function ParticleGlobe() {
  const mesh = useRef(null)
  const count = 1200

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count)
      const theta = Math.sqrt(count * Math.PI) * phi
      const r = 1.6
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)

      const t = i / count
      if (t < 0.33) { col[i * 3] = 0.96; col[i * 3 + 1] = 0.62; col[i * 3 + 2] = 0.04 }
      else if (t < 0.66) { col[i * 3] = 0.23; col[i * 3 + 1] = 0.31; col[i * 3 + 2] = 0.85 }
      else { col[i * 3] = 0.55; col[i * 3 + 1] = 0.36; col[i * 3 + 2] = 0.96 }
    }
    return { positions: pos, colors: col }
  }, [])

  useFrame((state) => {
    if (!mesh.current || REDUCED) return
    mesh.current.rotation.y = state.clock.elapsedTime * 0.12
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.1
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.025} vertexColors transparent opacity={0.85} sizeAttenuation />
    </points>
  )
}

function ConnectionLines() {
  const mesh = useRef(null)
  const count = 20

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 6)
    for (let i = 0; i < count; i++) {
      const phi1 = Math.random() * Math.PI
      const theta1 = Math.random() * Math.PI * 2
      const phi2 = Math.random() * Math.PI
      const theta2 = Math.random() * Math.PI * 2
      const r = 1.6
      pos[i * 6] = r * Math.sin(phi1) * Math.cos(theta1)
      pos[i * 6 + 1] = r * Math.sin(phi1) * Math.sin(theta1)
      pos[i * 6 + 2] = r * Math.cos(phi1)
      pos[i * 6 + 3] = r * Math.sin(phi2) * Math.cos(theta2)
      pos[i * 6 + 4] = r * Math.sin(phi2) * Math.sin(theta2)
      pos[i * 6 + 5] = r * Math.cos(phi2)
    }
    return pos
  }, [])

  useFrame((state) => {
    if (!mesh.current || REDUCED) return
    mesh.current.rotation.y = state.clock.elapsedTime * 0.12
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.1
  })

  return (
    <lineSegments ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#f59e0b" transparent opacity={0.15} />
    </lineSegments>
  )
}

export default function EdvantaScene() {
  if (!canUseWebGL()) return FALLBACK
  return (
    <WebGLBoundary fallback={FALLBACK}>
      <Canvas camera={{ position: [0, 0, 5], fov: 46 }} gl={{ antialias: true, alpha: true }} dpr={[1, 1.5]}>
        <color attach="background" args={['#09090f']} />
        <fog attach="fog" args={['#09090f', 10, 20]} />

        <ambientLight intensity={0.3} />
        <pointLight position={[4, 4, 4]} intensity={2} color="#f59e0b" />
        <pointLight position={[-4, -2, 2]} intensity={1.5} color="#3b4fd8" />
        <pointLight position={[0, 0, 4]} intensity={1} color="#8b5cf6" />

        <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.2}>
          <ParticleGlobe />
          <ConnectionLines />
        </Float>
      </Canvas>
    </WebGLBoundary>
  )
}
