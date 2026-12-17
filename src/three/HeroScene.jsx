import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import {
  analyticsTexture,
  createStudioEnvironment,
  crmTexture,
  disposeObject,
  hrTexture,
  imageTexture,
  paletteTexture,
  radialTexture,
} from './studio.js'
import { ccMark, laptop, monitor, panel, phone, tablet } from './devices.js'

const SHOT = '/projects/subwikhas-hub/homepage.webp'
const SHOT_MOBILE = '/projects/subwikhas-hub/mobile-homepage.webp'
const FLOOR = -2.25

/**
 * Where the camera stands for each chapter: the opening composition, then the
 * website, the phone, the CRM, the HR system and everything together.
 * `shift` pushes the subject right of centre to clear the copy on the left.
 */
const SHOTS = [
  { target: [0.55, -0.2, 0], from: [2, 1.35, 15.6], shift: 0.46 },
  { target: [0, 0.05, 0], from: [-0.7, 0.35, 7.3], shift: 0.4 },
  { target: [-2.55, -1.1, 1.5], from: [-1.5, -0.6, 6.4], shift: 0.36 },
  { target: [2.6, -1.35, 1.35], from: [1.1, 0.2, 6.9], shift: 0.4 },
  { target: [3.7, 1.55, -0.4], from: [4.7, 1.9, 5.2], shift: 0.4 },
  { target: [0.55, -0.2, 0], from: [-1.2, 2.3, 14.8], shift: 0.46 },
]

const ease = (t) => t * t * (3 - 2 * t)

function buildWorld(invalidate) {
  const world = new THREE.Group()

  const hero = monitor(imageTexture(SHOT, 4.16 / 2.46, invalidate))

  const crm = laptop(crmTexture())
  crm.position.set(2.6, FLOOR + 0.06, 1.35)
  crm.rotation.y = -0.42

  const mobile = phone(imageTexture(SHOT_MOBILE, 0.93 / 2.01, invalidate))
  mobile.position.set(-2.55, FLOOR + 1.1, 1.5)
  mobile.rotation.set(-0.04, 0.34, 0)

  const hr = tablet(hrTexture())
  hr.position.set(3.7, 1.55, -0.4)
  hr.rotation.y = -0.38

  const stats = panel(analyticsTexture(), 1.7, 1.12)
  stats.position.set(-2.35, 1.5, -1.3)
  stats.rotation.y = 0.36

  const kit = panel(paletteTexture(), 1.35, 0.79)
  kit.position.set(1.15, 2.05, -0.5)
  kit.rotation.set(0.06, -0.24, 0)

  const mark = ccMark()
  mark.position.set(-1.5, 2.15, -0.2)
  mark.scale.setScalar(0.72)

  const devices = [hero, crm, mobile, hr]
  const floaters = [hr, stats, kit, mark]
  floaters.forEach((object) => {
    object.userData.home = object.position.clone()
  })

  // Soft contact shadows under whatever rests on the floor.
  const blot = radialTexture('rgba(0,0,0,0.65)')
  ;[
    [0, 0.1, 3, 2],
    [2.6, 1.35, 3.8, 2.8],
    [-2.55, 1.5, 1.8, 1.1],
  ].forEach(([x, z, w, d]) => {
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshBasicMaterial({ map: blot, transparent: true, depthWrite: false }),
    )
    shadow.rotation.x = -Math.PI / 2
    shadow.position.set(x, FLOOR - 0.005, z)
    world.add(shadow)
  })

  // Abstract background geometries — wireframe/metallic shapes that float
  // behind the main scene for visual depth.
  const icoMat = new THREE.MeshStandardMaterial({
    color: '#245b91',
    emissive: '#102c50',
    emissiveIntensity: 0.5,
    roughness: 0.15,
    metalness: 0.9,
    wireframe: true,
    transparent: true,
    opacity: 0.65,
  })
  const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 0), icoMat)
  ico.position.set(5.8, 2.0, -2.8)
  ico.userData.home = ico.position.clone()
  ico.userData.rotSpeed = { x: 0.19, y: 0.13 }

  const torusMat = new THREE.MeshStandardMaterial({
    color: '#3e80b8',
    emissive: '#1d4b7c',
    emissiveIntensity: 0.4,
    roughness: 0.2,
    metalness: 0.95,
    transparent: true,
    opacity: 0.7,
  })
  const torus = new THREE.Mesh(new THREE.TorusKnotGeometry(0.5, 0.13, 80, 16), torusMat)
  torus.position.set(-5.2, 1.6, -2.2)
  torus.userData.home = torus.position.clone()
  torus.userData.rotSpeed = { x: 0.11, y: 0.17 }

  const octMat = new THREE.MeshStandardMaterial({
    color: '#65a9dd',
    emissive: '#245b91',
    emissiveIntensity: 0.3,
    roughness: 0.08,
    metalness: 1.0,
    transparent: true,
    opacity: 0.55,
    wireframe: true,
  })
  const oct = new THREE.Mesh(new THREE.OctahedronGeometry(0.7), octMat)
  oct.position.set(0.8, 4.2, -3.8)
  oct.userData.home = oct.position.clone()
  oct.userData.rotSpeed = { x: 0.08, y: 0.22 }

  const abstracts = [ico, torus, oct]
  abstracts.forEach((obj) => {
    obj.userData.home = obj.position.clone()
  })

  world.add(...devices, stats, kit, mark, ico, torus, oct)
  return { world, floaters, mark, abstracts }
}

/** Slow dust with a soft focus, standing in for lens depth. */
function dust(count) {
  const positions = new Float32Array(count * 3)
  // A fixed sequence, so the composition is the same on every visit.
  const random = (i) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (random(i * 3 + 1) - 0.5) * 18
    positions[i * 3 + 1] = random(i * 3 + 2) * 7 - 2
    positions[i * 3 + 2] = (random(i * 3 + 3) - 0.7) * 10
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      map: radialTexture('rgba(147,196,232,0.9)'),
      size: 0.075,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    }),
  )
}

function Studio({ progressRef, pointerRef, quality, still, onReady }) {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)
  const invalidate = useThree((state) => state.invalidate)

  const { world, floaters, mark, abstracts } = useMemo(() => buildWorld(invalidate), [invalidate])
  const particles = useMemo(() => dust(quality === 'high' ? 220 : 70), [quality])
  const smooth = useRef({ progress: 0, x: 0, y: 0 })

  useEffect(() => {
    const environment = createStudioEnvironment(gl)
    scene.environment = environment.texture
    invalidate()
    onReady?.()
    return () => {
      scene.environment = null
      environment.dispose()
    }
  }, [gl, scene, invalidate, onReady])

  useEffect(
    () => () => {
      disposeObject(world)
      disposeObject(particles)
      abstracts.forEach(disposeObject)
    },
    [world, particles, abstracts],
  )

  const vectors = useMemo(
    () => ({
      target: new THREE.Vector3(),
      position: new THREE.Vector3(),
      next: new THREE.Vector3(),
      right: new THREE.Vector3(),
      up: new THREE.Vector3(0, 1, 0),
    }),
    [],
  )

  useFrame((state, delta) => {
    const { camera, size, clock } = state
    const dt = Math.min(delta, 0.05)
    const s = smooth.current
    const goal = progressRef?.current ?? 0
    const pointer = pointerRef?.current ?? { x: 0, y: 0 }

    s.progress = THREE.MathUtils.damp(s.progress, goal, 5, dt)
    s.x = THREE.MathUtils.damp(s.x, still ? 0 : pointer.x, 3.5, dt)
    s.y = THREE.MathUtils.damp(s.y, still ? 0 : pointer.y, 3.5, dt)

    const scaled = THREE.MathUtils.clamp(s.progress, 0, 1) * (SHOTS.length - 1)
    const index = Math.min(Math.floor(scaled), SHOTS.length - 2)
    // Hold on each shot, travel between them.
    const t = ease(THREE.MathUtils.clamp((scaled - index - 0.2) / 0.6, 0, 1))
    const a = SHOTS[index]
    const b = SHOTS[index + 1]

    vectors.target.fromArray(a.target).lerp(vectors.next.fromArray(b.target), t)
    vectors.position.fromArray(a.from).lerp(vectors.next.fromArray(b.from), t)

    const aspect = size.width / size.height
    const centred = !progressRef
    if (centred) {
      // Small screens: the whole bench, centred, backed off to fit the width.
      vectors.target.set(0.7, -0.15, 0)
      vectors.position.set(1.2, 0.9, Math.max(10.4, 15.8 / Math.max(aspect, 0.6)))
    } else {
      // Narrower desktops stand further back, and pan so the subject clears
      // the copy column.
      const fit = Math.max(1, 1.7 / aspect)
      vectors.position.sub(vectors.target).multiplyScalar(fit).add(vectors.target)

      const distance = vectors.position.distanceTo(vectors.target)
      const halfWidth = distance * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * aspect
      const shift = halfWidth * THREE.MathUtils.lerp(a.shift, b.shift, t)
      vectors.right.subVectors(vectors.target, vectors.position).cross(vectors.up).normalize()
      vectors.position.addScaledVector(vectors.right, -shift)
      vectors.target.addScaledVector(vectors.right, -shift)
    }

    vectors.position.x += s.x * 0.7
    vectors.position.y -= s.y * 0.4
    camera.position.copy(vectors.position)
    camera.lookAt(vectors.target)

    if (!still) {
      const time = clock.elapsedTime
      floaters.forEach((object, i) => {
        object.position.y = object.userData.home.y + Math.sin(time * 0.55 + i * 1.7) * 0.06
      })
      mark.rotation.y = Math.sin(time * 0.35) * 0.45 + s.x * 0.25
      particles.rotation.y = time * 0.012
      // Abstract background geometries — slow rotation and gentle bob
      abstracts.forEach((obj, i) => {
        const rs = obj.userData.rotSpeed
        obj.rotation.x += rs.x * dt
        obj.rotation.y += rs.y * dt
        obj.position.y = obj.userData.home.y + Math.sin(time * 0.3 + i * 2.3) * 0.14
      })
    }
  })

  return (
    <>
      <fog attach="fog" args={['#070f1c', 17, 32]} />
      <hemisphereLight args={['#bcd9f5', '#0a1424', 0.5]} />
      <directionalLight
        position={[-4, 6, 5]}
        intensity={1.6}
        castShadow={quality === 'high'}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0004}
        shadow-radius={5}
      />
      <directionalLight position={[6, 2, -4]} intensity={1.1} color="#65a9dd" />
      <primitive object={world} />
      <primitive object={particles} />
      {quality === 'high' ? (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR - 0.01, 0]} receiveShadow>
          <planeGeometry args={[30, 20]} />
          <shadowMaterial opacity={0.35} />
        </mesh>
      ) : null}
    </>
  )
}

/**
 * The CampusCreatives workspace in 3D.
 *
 * `progressRef` (0 to 1) walks the camera through the chapters; without it the
 * scene holds a single centred composition. Rendering stops whenever `active`
 * is false.
 */
export default function HeroScene({
  progressRef,
  pointerRef,
  quality = 'high',
  active = true,
  still = false,
  onReady,
}) {
  return (
    <Canvas
      aria-hidden="true"
      shadows={quality === 'high' ? 'percentage' : false}
      dpr={[1, quality === 'high' ? 1.75 : 1.5]}
      camera={{ fov: 34, position: SHOTS[0].from, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={!active ? 'never' : still ? 'demand' : 'always'}
      style={{ pointerEvents: 'none' }}
      onCreated={({ gl }) => {
        // Reading shader logs stalls the GPU; only worth it while developing.
        gl.debug.checkShaderErrors = import.meta.env.DEV
      }}
    >
      <Studio
        progressRef={progressRef}
        pointerRef={pointerRef}
        quality={quality}
        still={still}
        onReady={onReady}
      />
    </Canvas>
  )
}
