import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const COLUMNS = 30
const ROWS = 12
const GAP = 0.78

/**
 * A floor of tiles that lifts and lights under the pointer, like keys pressed
 * from below. One instanced mesh, so the whole floor is a single draw call.
 */
function Floor() {
  const mesh = useRef(null)
  const gl = useThree((state) => state.gl)
  const pointer = useRef(new THREE.Vector2(0.55, -0.2))

  const tools = useMemo(
    () => ({
      geometry: new RoundedBoxGeometry(0.66, 0.2, 0.66, 2, 0.06),
      material: new THREE.MeshStandardMaterial({ metalness: 0.35, roughness: 0.4 }),
      dummy: new THREE.Object3D(),
      color: new THREE.Color(),
      base: new THREE.Color('#12345c'),
      lit: new THREE.Color('#65a9dd'),
      ray: new THREE.Raycaster(),
      ground: new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
      hit: new THREE.Vector3(),
      target: new THREE.Vector3(),
    }),
    [],
  )

  useEffect(() => {
    const move = (event) => {
      const rect = gl.domElement.getBoundingClientRect()
      pointer.current.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -(((event.clientY - rect.top) / rect.height) * 2 - 1),
      )
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      tools.geometry.dispose()
      tools.material.dispose()
    }
  }, [gl, tools])

  useFrame(({ camera, clock }, delta) => {
    const { dummy, color, base, lit, ray, ground, hit, target } = tools
    ray.setFromCamera(pointer.current, camera)
    if (ray.ray.intersectPlane(ground, target)) {
      hit.lerp(target, 1 - Math.exp(-6 * Math.min(delta, 0.05)))
    }

    const time = clock.elapsedTime
    for (let r = 0; r < ROWS; r += 1) {
      for (let c = 0; c < COLUMNS; c += 1) {
        const i = r * COLUMNS + c
        const x = (c - (COLUMNS - 1) / 2) * GAP
        const z = (r - (ROWS - 1) / 2) * GAP
        const near = Math.max(0, 1 - Math.hypot(x - hit.x, z - hit.z) / 2.6)
        const wave = Math.sin(time * 0.7 + x * 0.55 + z * 0.8) * 0.07
        dummy.position.set(x, wave + near * near * 0.9, z)
        dummy.updateMatrix()
        mesh.current.setMatrixAt(i, dummy.matrix)
        mesh.current.setColorAt(i, color.copy(base).lerp(lit, near * near))
      }
    }
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.instanceColor.needsUpdate = true
  })

  return (
    <instancedMesh
      ref={mesh}
      args={[tools.geometry, tools.material, COLUMNS * ROWS]}
      frustumCulled={false}
    />
  )
}

export default function ContactScene({ active = true }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ fov: 36, position: [0, 5.2, 9.5] }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'none' }}
      onCreated={({ camera, gl }) => {
        camera.lookAt(0, 1.4, 0)
        gl.debug.checkShaderErrors = import.meta.env.DEV
      }}
    >
      <fog attach="fog" args={['#102c50', 9, 17]} />
      <hemisphereLight args={['#bcd9f5', '#0a1830', 1.1]} />
      <directionalLight position={[-5, 8, 3]} intensity={1.8} />
      <Floor />
    </Canvas>
  )
}
