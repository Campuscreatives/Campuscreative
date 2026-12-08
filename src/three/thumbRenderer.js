/**
 * One offscreen WebGL context that draws every service object.
 *
 * Browsers cap the number of live contexts, so ten cards must not mean ten
 * canvases with ten contexts. Each card owns a plain 2D canvas and asks this
 * renderer for a frame. When the last card unmounts, everything is released.
 */
import * as THREE from 'three'
import { createStudioEnvironment, disposeObject, radialTexture } from './studio.js'
import { SERVICE_MODELS } from './serviceModels.js'

let studio = null
let users = 0
let releaseTimer = null

function open() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.debug.checkShaderErrors = import.meta.env.DEV

  const scene = new THREE.Scene()
  const environment = createStudioEnvironment(renderer)
  scene.environment = environment.texture

  const key = new THREE.DirectionalLight('#ffffff', 1.8)
  key.position.set(-3, 5, 5)
  const rim = new THREE.DirectionalLight('#65a9dd', 1.2)
  rim.position.set(4, 1, -3)
  scene.add(key, rim, new THREE.HemisphereLight('#ffffff', '#6b7c93', 0.7))

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 1.4),
    new THREE.MeshBasicMaterial({
      map: radialTexture('rgba(16,44,80,0.35)', 'rgba(16,44,80,0)'),
      transparent: true,
      depthWrite: false,
    }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -1.45
  scene.add(shadow)

  const camera = new THREE.PerspectiveCamera(30, 4 / 3, 0.1, 30)
  camera.position.set(0, 1.5, 7)
  camera.lookAt(0, -0.05, 0)

  return { renderer, scene, camera, environment, shadow, models: new Map() }
}

function close() {
  if (!studio) return
  const { renderer, environment, shadow, models } = studio
  models.forEach(disposeObject)
  disposeObject(shadow)
  environment.dispose()
  renderer.dispose()
  renderer.forceContextLoss()
  studio = null
}

export function retain() {
  users += 1
  clearTimeout(releaseTimer)
}

export function release() {
  users -= 1
  // A short grace period, so route changes do not rebuild the context.
  if (users <= 0) releaseTimer = setTimeout(close, 4000)
}

/** Whether there is an object for this service. */
export const has = (slug) => Boolean(SERVICE_MODELS[slug])

/** Draws `slug` into a 2D canvas. `time` is 0 at rest. */
export function draw(slug, canvas, { time = 0, turn = 0 } = {}) {
  const build = SERVICE_MODELS[slug]
  if (!build) return
  studio ??= open()

  const { renderer, scene, camera, models } = studio
  let model = models.get(slug)
  if (!model) {
    const object = build()
    model = new THREE.Group()
    model.add(object)
    model.userData.animate = object.userData.animate
    models.set(slug, model)
  }

  const { width, height } = canvas
  renderer.setSize(width, height, false)
  camera.aspect = width / height
  camera.updateProjectionMatrix()

  model.userData.animate?.(time)
  model.rotation.y = -0.38 + turn

  scene.add(model)
  renderer.render(scene, camera)
  scene.remove(model)

  const context = canvas.getContext('2d')
  context.clearRect(0, 0, width, height)
  context.drawImage(renderer.domElement, 0, 0, width, height)
}
