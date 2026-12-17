import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Box, Edges, Environment, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { canUseWebGL, WebGLBoundary } from '../shared/SceneSafe.jsx'

const FALLBACK = <div style={{ width: '100%', height: '100%', background: 'radial-gradient(ellipse at 60% 40%, #c4915a18 0%, #0f1419 70%)' }} />

const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Building({ position, height, width, delay = 0 }) {
  const mesh = useRef(null)
  useFrame((state) => {
    if (!mesh.current || REDUCED) return
    const t = (state.clock.elapsedTime + delay) * 0.5
    mesh.current.position.y = position[1] + Math.sin(t * 0.4) * 0.03
  })

  return (
    <group ref={mesh} position={position}>
      <Box args={[width, height, width * 0.8]}>
        <meshStandardMaterial color="#1a2a3a" metalness={0.6} roughness={0.3} />
      </Box>
      <Box args={[width, height, width * 0.8]}>
        <Edges color="#c4915a" lineWidth={1} />
      </Box>
      {/* Windows */}
      {Array.from({ length: Math.floor(height / 0.6) }).map((_, i) =>
        Array.from({ length: 2 }).map((_, j) => (
          <mesh key={`${i}-${j}`} position={[(-width / 4) + j * (width / 2), -height / 2 + 0.4 + i * 0.6, width * 0.41]}>
            <planeGeometry args={[0.12, 0.2]} />
            <meshStandardMaterial color="#c4915a" emissive="#c4915a" emissiveIntensity={0.4} transparent opacity={0.7} />
          </mesh>
        ))
      )}
    </group>
  )
}

function GroundPlane() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry args={[20, 20, 20, 20]} />
      <meshStandardMaterial color="#0f1419" wireframe opacity={0.3} transparent />
    </mesh>
  )
}

export default function EstoraScene() {
  if (!canUseWebGL()) return FALLBACK
  return (
    <WebGLBoundary fallback={FALLBACK}>
      <Canvas camera={{ position: [0, 2, 7], fov: 48 }} gl={{ antialias: true, alpha: true }} dpr={[1, 1.5]}>
        <color attach="background" args={['#0f1419']} />
        <fog attach="fog" args={['#0f1419', 12, 24]} />

        <ambientLight intensity={0.2} />
        <pointLight position={[4, 6, 4]} intensity={3} color="#c4915a" />
        <pointLight position={[-4, 4, 2]} intensity={2} color="#e8e0d8" />
        <spotLight position={[0, 10, 2]} intensity={5} color="#fff8f0" angle={0.4} penumbra={0.8} />

        <GroundPlane />
        <Building position={[0, -0.5, 0]} height={3} width={0.8} delay={0} />
        <Building position={[1.6, -0.8, -1]} height={2.4} width={0.6} delay={1} />
        <Building position={[-1.5, -0.9, -0.5]} height={2.2} width={0.55} delay={2} />
        <Building position={[2.8, -1, -0.5]} height={1.8} width={0.5} delay={0.5} />
        <Building position={[-2.8, -1.1, -0.8]} height={1.6} width={0.45} delay={1.5} />
        <Building position={[0, -1, -2]} height={1.4} width={0.4} delay={3} />

        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2.5} />
        <Environment preset="night" />
      </Canvas>
    </WebGLBoundary>
  )
}
