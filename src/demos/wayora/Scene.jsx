import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { canUseWebGL, WebGLBoundary } from '../shared/SceneSafe.jsx'

const FALLBACK = <div style={{ width: '100%', height: '100%', background: 'radial-gradient(ellipse at 60% 40%, #0ea5b818 0%, #030f1c 70%)' }} />

const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Earth() {
  const earthRef = useRef(null)
  const atmosphereRef = useRef(null)

  useFrame((state) => {
    if (!earthRef.current || REDUCED) return
    earthRef.current.rotation.y = state.clock.elapsedTime * 0.08
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y = state.clock.elapsedTime * 0.06
    }
  })

  return (
    <Float speed={0.4} floatIntensity={0.2} rotationIntensity={0.05}>
      {/* Core */}
      <Sphere ref={earthRef} args={[1.5, 64, 64]}>
        <meshStandardMaterial color="#0d4f6e" metalness={0.1} roughness={0.6} />
      </Sphere>

      {/* Ocean overlay */}
      <Sphere args={[1.502, 64, 64]}>
        <meshStandardMaterial color="#0ea5b8" transparent opacity={0.35} metalness={0.3} roughness={0.3} />
      </Sphere>

      {/* Atmosphere glow */}
      <Sphere ref={atmosphereRef} args={[1.65, 32, 32]}>
        <meshStandardMaterial color="#0ea5b8" transparent opacity={0.08} side={THREE.BackSide} />
      </Sphere>
    </Float>
  )
}

function DestinationPins() {
  const pins = useMemo(() => [
    { phi: 1.2, theta: 0.5, label: 'Santorini', color: '#f5d78a' },
    { phi: 0.6, theta: 2.4, label: 'Kyoto', color: '#0ea5b8' },
    { phi: 0.3, theta: 1.4, label: 'Maldives', color: '#f5d78a' },
    { phi: 1.8, theta: -1.2, label: 'Patagonia', color: '#0ea5b8' },
    { phi: 0.9, theta: 0.0, label: 'Marrakech', color: '#f5d78a' },
    { phi: 0.5, theta: 2.0, label: 'Bali', color: '#0ea5b8' },
  ], [])

  const group = useRef(null)
  useFrame((state) => {
    if (!group.current || REDUCED) return
    group.current.rotation.y = state.clock.elapsedTime * 0.08
  })

  const r = 1.56
  return (
    <group ref={group}>
      {pins.map((pin, i) => {
        const x = r * Math.sin(pin.phi) * Math.cos(pin.theta)
        const y = r * Math.cos(pin.phi)
        const z = r * Math.sin(pin.phi) * Math.sin(pin.theta)
        return (
          <group key={i} position={[x, y, z]}>
            <mesh>
              <sphereGeometry args={[0.04, 16, 16]} />
              <meshStandardMaterial color={pin.color} emissive={pin.color} emissiveIntensity={0.8} />
            </mesh>
            {/* Pulse ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.07, 0.09, 24]} />
              <meshStandardMaterial color={pin.color} transparent opacity={0.5} side={THREE.DoubleSide} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function OrbitRings() {
  return [1.9, 2.3].map((r, i) => (
    <mesh key={i} rotation={[Math.PI / 2 + i * 0.3, i * 0.5, 0]}>
      <ringGeometry args={[r, r + 0.015, 128]} />
      <meshStandardMaterial color="#0ea5b8" transparent opacity={0.12} side={THREE.DoubleSide} />
    </mesh>
  ))
}

function Stars() {
  const ref = useRef(null)
  const count = 1500
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60
      pos[i * 3 + 2] = (Math.random() - 0.5) * 60
    }
    return pos
  }, [])

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#f0f9ff" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

export default function WayoraScene() {
  if (!canUseWebGL()) return FALLBACK
  return (
    <WebGLBoundary fallback={FALLBACK}>
      <Canvas camera={{ position: [0, 1, 5.5], fov: 46 }} gl={{ antialias: true, alpha: true }} dpr={[1, 1.5]}>
        <color attach="background" args={['#030f1c']} />
        <fog attach="fog" args={['#030f1c', 15, 30]} />

        <ambientLight intensity={0.15} />
        <pointLight position={[5, 3, 4]} intensity={3} color="#0ea5b8" />
        <pointLight position={[-4, -2, 2]} intensity={2} color="#f5d78a" />
        <spotLight position={[0, 8, 0]} intensity={4} color="#c8e8ff" angle={0.5} penumbra={0.9} />

        <Stars />
        <Earth />
        <DestinationPins />
        <OrbitRings />
      </Canvas>
    </WebGLBoundary>
  )
}
