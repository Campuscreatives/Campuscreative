/**
 * ContactBackdrop — Three.js 3D floating geometric blocks
 *
 * 22 blocks (high tier) / 12 blocks (low tier) in layered depth.
 * Glass + metallic + wireframe materials, cyan/navy palette.
 * Mouse-driven camera parallax, GSAP entrance fade-in.
 * prefers-reduced-motion → static frame, no loop.
 * Lazy-mounts via IntersectionObserver when section nears viewport.
 */

import { useRef, useEffect, useState, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { getTier } from '../../three/capability.js'

// ── Hero background colour (matches CSS) ──────────────────────────────────────
const BG = '#0d1f3c'

// ── Block definitions ─────────────────────────────────────────────────────────
// p:[x,y,z]  s:[w,h,d]  t:'glass'|'metal'|'wire'
// sp: float speed  ph: phase  rs: y-rotation speed
const BLOCKS_HIGH = [
  // Deep background  z -8 to -10
  { p: [-12,  0.0, -9], s: [0.6, 2.5, 0.6], t: 'metal', sp: 0.30, ph: 0.00, rs: 0.20 },
  { p: [ -7,  0.3, -8], s: [0.5, 1.0, 0.5], t: 'wire',  sp: 0.50, ph: 1.20, rs: 0.60 },
  { p: [ -2,  0.0, -9], s: [0.8, 1.8, 0.8], t: 'glass', sp: 0.40, ph: 2.40, rs: 0.15 },
  { p: [  2,  0.4, -8], s: [1.5, 0.3, 1.5], t: 'glass', sp: 0.25, ph: 0.80, rs: 0.08 },
  { p: [  7,  0.0, -9], s: [0.6, 2.8, 0.6], t: 'wire',  sp: 0.35, ph: 3.10, rs: 0.35 },
  { p: [ 12,  0.0, -8], s: [0.9, 1.2, 0.9], t: 'metal', sp: 0.45, ph: 1.60, rs: 0.25 },
  // Mid background   z -4 to -6
  { p: [-10,  0.0, -5], s: [1.0, 2.0, 1.0], t: 'glass', sp: 0.55, ph: 0.40, rs: 0.18 },
  { p: [ -5, -0.2, -4], s: [0.6, 1.4, 0.6], t: 'wire',  sp: 0.65, ph: 2.00, rs: 0.45 },
  { p: [  0,  0.5, -5], s: [1.8, 0.4, 1.8], t: 'metal', sp: 0.30, ph: 1.40, rs: 0.10 },
  { p: [  5,  0.0, -4], s: [0.7, 2.2, 0.7], t: 'glass', sp: 0.50, ph: 2.80, rs: 0.28 },
  { p: [ 10,  0.0, -5], s: [1.1, 1.5, 1.1], t: 'wire',  sp: 0.40, ph: 0.60, rs: 0.22 },
  { p: [ 14, -0.3, -4], s: [0.4, 3.5, 0.4], t: 'metal', sp: 0.30, ph: 1.90, rs: 0.08 },
  // Mid foreground   z -1 to -2
  { p: [ -8,  0.0, -2], s: [0.8, 1.7, 0.8], t: 'glass', sp: 0.70, ph: 0.20, rs: 0.25 },
  { p: [ -3,  0.3, -1], s: [0.7, 0.7, 0.7], t: 'wire',  sp: 0.85, ph: 1.50, rs: 0.65 },
  { p: [  3, -0.2, -2], s: [0.7, 2.0, 0.7], t: 'glass', sp: 0.60, ph: 2.30, rs: 0.18 },
  { p: [  8,  0.2, -1], s: [1.1, 1.1, 1.1], t: 'metal', sp: 0.55, ph: 0.90, rs: 0.38 },
  { p: [ 13,  0.0, -2], s: [0.5, 2.5, 0.5], t: 'wire',  sp: 0.45, ph: 3.00, rs: 0.18 },
  // Near              z 0–2
  { p: [-14,  0.0,  1], s: [1.2, 1.2, 1.2], t: 'glass', sp: 0.80, ph: 0.70, rs: 0.42 },
  { p: [ 14,  0.0,  1], s: [0.7, 1.6, 0.7], t: 'metal', sp: 0.75, ph: 2.10, rs: 0.30 },
  // Accent bars (elongated)
  { p: [ -6,  0.7, -6], s: [0.28, 0.28, 2.6], t: 'wire',  sp: 0.40, ph: 1.10, rs: 0.28 },
  { p: [  6, -0.4, -3], s: [2.6, 0.28, 0.28], t: 'glass', sp: 0.50, ph: 2.50, rs: 0.18 },
  { p: [-11,  0.0, -3], s: [0.28, 0.28, 2.6], t: 'metal', sp: 0.60, ph: 0.30, rs: 0.35 },
]

const BLOCKS_LOW = [
  ...BLOCKS_HIGH.slice(0, 6),
  ...BLOCKS_HIGH.slice(6, 10),
  ...BLOCKS_HIGH.slice(12, 14),
]

// ── Shared geometry refs ──────────────────────────────────────────────────────
// Created inside scene so they're always client-side.

// ── Single floating block ─────────────────────────────────────────────────────
function FloatingBlock({ p, s, t, sp, ph, rs, reduced, boxGeo, edgeGeo }) {
  const groupRef = useRef()
  const baseY    = p[1]
  const initRotY = ph * 1.1

  useFrame(({ clock }) => {
    if (!groupRef.current || reduced) return
    const elapsed = clock.elapsedTime
    groupRef.current.position.y = baseY + Math.sin(elapsed * sp + ph) * 0.11
    groupRef.current.rotation.y = initRotY + elapsed * rs * 0.28
  })

  const isMetal = t === 'metal'
  const isWire  = t === 'wire'

  return (
    <group ref={groupRef} position={[p[0], p[1], p[2]]} scale={s}>
      <mesh geometry={boxGeo}>
        {isMetal ? (
          <meshStandardMaterial
            color="#1e3a8a"
            metalness={0.90}
            roughness={0.14}
            envMapIntensity={1.8}
          />
        ) : (
          <meshPhysicalMaterial
            color={isWire ? '#38bdf8' : '#0ea5e9'}
            opacity={isWire ? 0.07 : 0.30}
            transparent
            roughness={0.06}
            metalness={0.08}
            side={THREE.DoubleSide}
          />
        )}
      </mesh>

      {/* Cyan edge lines for glass and wire types */}
      {!isMetal && (
        <lineSegments geometry={edgeGeo} scale={[1.002, 1.002, 1.002]}>
          <lineBasicMaterial
            color="#38bdf8"
            transparent
            opacity={isWire ? 0.68 : 0.28}
          />
        </lineSegments>
      )}
    </group>
  )
}

// ── Camera parallax ───────────────────────────────────────────────────────────
function CameraRig({ mouse, reduced }) {
  const { camera } = useThree()

  useFrame(() => {
    if (reduced) return
    camera.position.x += (mouse.current[0] * 1.6 - camera.position.x) * 0.032
    camera.position.y += (mouse.current[1] * 0.5 + 2.0 - camera.position.y) * 0.032
    camera.lookAt(0, 0, -4)
  })
  return null
}

// ── Scene contents ────────────────────────────────────────────────────────────
function BlocksScene({ mouse, reduced, hi }) {
  const blocks  = hi ? BLOCKS_HIGH : BLOCKS_LOW
  const { scene } = useThree()

  // Shared single-unit box geometry
  const boxGeo  = useMemo(() => new THREE.BoxGeometry(1, 1, 1), [])
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), [])

  // Set scene background to match hero colour so fog blends correctly
  useEffect(() => {
    const prev = scene.background
    scene.background = new THREE.Color(BG)
    return () => { scene.background = prev }
  }, [scene])

  useEffect(() => {
    return () => {
      boxGeo.dispose()
      edgeGeo.dispose()
    }
  }, [boxGeo, edgeGeo])

  return (
    <>
      {/* Atmospheric depth fog */}
      <fogExp2 attach="fog" args={[BG, 0.038]} />

      {/* Lighting */}
      <ambientLight color="#0a1628" intensity={3.0} />
      <pointLight color="#38bdf8" intensity={4.0} position={[5, 8, 2]}  distance={40} decay={2} />
      <pointLight color="#1d4ed8" intensity={3.0} position={[-8, 2, -2]} distance={35} decay={2} />
      <pointLight color="#60a5fa" intensity={2.0} position={[0, -4, 6]}  distance={25} decay={2} />
      <pointLight color="#0891b2" intensity={1.5} position={[10, 4, -5]} distance={30} decay={2} />

      <CameraRig mouse={mouse} reduced={reduced} />

      {blocks.map((b, i) => (
        <FloatingBlock
          key={i}
          {...b}
          reduced={reduced}
          boxGeo={boxGeo}
          edgeGeo={edgeGeo}
        />
      ))}
    </>
  )
}

// ── Outer component ───────────────────────────────────────────────────────────
export default function ContactBackdrop() {
  const wrapRef = useRef(null)
  const mouse   = useRef([0, 0])
  const [mounted, setMounted] = useState(false)

  const tier    = getTier()
  const hi      = tier === 'high'
  const reduced = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

  // Lazy-mount when hero section approaches viewport
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setMounted(true); io.disconnect() } },
      { rootMargin: '300px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Mouse tracking — world-space range [-1, 1]
  useEffect(() => {
    if (!mounted) return
    const onMove = (e) => {
      const rect = wrapRef.current?.getBoundingClientRect()
      if (!rect) return
      mouse.current = [
        ((e.clientX - rect.left) / rect.width  - 0.5) * 2,
        ((e.clientY - rect.top)  / rect.height - 0.5) * -2,
      ]
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [mounted])

  // Entrance fade-in
  useEffect(() => {
    if (!mounted || !wrapRef.current) return
    gsap.fromTo(
      wrapRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.8, ease: 'power2.out', delay: 0.15 },
    )
  }, [mounted])

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {mounted && (
        <Canvas
          camera={{ position: [0, 2, 10], fov: 70, near: 0.1, far: 35 }}
          dpr={[1, hi ? 2 : 1.5]}
          gl={{ antialias: hi, alpha: false, powerPreference: 'high-performance' }}
          frameloop={reduced ? 'demand' : 'always'}
          style={{ width: '100%', height: '100%' }}
        >
          <BlocksScene mouse={mouse} reduced={reduced} hi={hi} />
        </Canvas>
      )}

      {/* Text-readability gradient — darkens the left side where heading sits */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, rgb(13 31 60 / 0.92) 0%, rgb(13 31 60 / 0.60) 45%, rgb(13 31 60 / 0.15) 100%)',
        }}
      />

      {/* Top vignette so horizon doesn't look cut */}
      <div
        className="absolute inset-x-0 top-0 h-20 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgb(13 31 60 / 0.70), transparent)' }}
      />
    </div>
  )
}
