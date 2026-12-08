/**
 * The studio: environment lighting, materials, geometry helpers and the
 * canvas textures shown on screens.
 *
 * Plain three.js, so the React scenes and the offscreen thumbnail renderer
 * share one implementation.
 */
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export const COLORS = {
  navy: '#102c50',
  blue: '#245b91',
  light: '#65a9dd',
  pale: '#dcebfa',
  grey: '#aeb8c6',
  graphite: '#232c3b',
  white: '#f5f8fc',
}

/**
 * A photographic studio as an environment map: a dim room with three soft
 * boxes. Generated on the GPU, so there is no HDRI to download.
 */
export function createStudioEnvironment(renderer) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#0d1524')

  const softbox = (color, intensity, w, h, position) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity) }),
    )
    mesh.position.set(...position)
    mesh.lookAt(0, 0, 0)
    scene.add(mesh)
  }

  softbox('#ffffff', 4, 7, 4, [-4, 6, 4])
  softbox('#9fcaf0', 2.5, 3, 7, [8, 1, -2])
  softbox('#ffffff', 1.2, 10, 3, [0, -2, 9])
  softbox('#4d7fb5', 1.5, 8, 4, [-7, 0, -6])

  const pmrem = new THREE.PMREMGenerator(renderer)
  const target = pmrem.fromScene(scene, 0.04)
  pmrem.dispose()
  disposeObject(scene)

  return target
}

export function material(color, { metalness = 0.1, roughness = 0.45, ...rest } = {}) {
  return new THREE.MeshStandardMaterial({ color, metalness, roughness, ...rest })
}

export const metal = (color = COLORS.grey) => material(color, { metalness: 0.9, roughness: 0.28 })

export function box(w, h, d, mat, radius = 0.04) {
  const mesh = new THREE.Mesh(
    new RoundedBoxGeometry(w, h, d, 3, Math.min(radius, w / 2.1, h / 2.1, d / 2.1)),
    mat,
  )
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

/** A rounded rectangle with corner-correct UVs, for screens. */
export function roundedPlane(w, h, r) {
  const shape = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  shape.moveTo(x + r, y)
  shape.lineTo(x + w - r, y)
  shape.quadraticCurveTo(x + w, y, x + w, y + r)
  shape.lineTo(x + w, y + h - r)
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  shape.lineTo(x + r, y + h)
  shape.quadraticCurveTo(x, y + h, x, y + h - r)
  shape.lineTo(x, y + r)
  shape.quadraticCurveTo(x, y, x + r, y)

  const geometry = new THREE.ShapeGeometry(shape, 6)
  const position = geometry.attributes.position
  const uv = geometry.attributes.uv
  for (let i = 0; i < position.count; i += 1) {
    uv.setXY(i, (position.getX(i) - x) / w, (position.getY(i) - y) / h)
  }
  return geometry
}

/** A lit screen showing a texture. Unaffected by tone mapping, like a display. */
export function screen(texture, w, h, radius = 0.04) {
  const mesh = new THREE.Mesh(
    roundedPlane(w, h, radius),
    new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }),
  )
  return mesh
}

/**
 * An image as a screen texture, cropped from the top like a real browser
 * showing a page. Returns immediately; the picture fills in when it loads.
 */
export function imageTexture(src, aspect, onLoad) {
  const canvas = document.createElement('canvas')
  canvas.width = aspect >= 1 ? 1280 : Math.round(1024 * aspect)
  canvas.height = aspect >= 1 ? Math.round(1280 / aspect) : 1024

  const ctx = canvas.getContext('2d')
  ctx.fillStyle = COLORS.graphite
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4

  const image = new Image()
  image.decoding = 'async'
  image.onload = () => {
    const scale = Math.max(canvas.width / image.width, canvas.height / image.height)
    const width = image.width * scale
    ctx.drawImage(image, (canvas.width - width) / 2, 0, width, image.height * scale)
    texture.needsUpdate = true
    onLoad?.()
  }
  image.src = src

  return texture
}

function drawingTexture(width, height, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext('2d'), width, height)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

const FONT = 'Inter, system-ui, sans-serif'

function rect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
  ctx.fillStyle = fill
  ctx.fill()
}

function text(ctx, value, x, y, size, color, weight = 500) {
  ctx.font = `${weight} ${size}px ${FONT}`
  ctx.fillStyle = color
  ctx.fillText(value, x, y)
}

function appFrame(ctx, w, h, title) {
  rect(ctx, 0, 0, w, h, 0, '#f5f8fc')
  rect(ctx, 0, 0, 150, h, 0, '#102c50')
  text(ctx, 'CampusCreatives', 20, 40, 15, '#ffffff', 700)
  for (let i = 0; i < 6; i += 1) {
    rect(ctx, 20, 80 + i * 38, i === 0 ? 108 : 84, 10, 5, i === 0 ? '#65a9dd' : '#2d4d78')
  }
  text(ctx, title, 178, 48, 26, '#14243a', 700)
  rect(ctx, w - 150, 24, 126, 30, 15, '#dcebfa')
  text(ctx, 'SAMPLE DATA', w - 135, 44, 12, '#245b91', 700)
}

export function crmTexture() {
  return drawingTexture(960, 600, (ctx, w, h) => {
    appFrame(ctx, w, h, 'Sales pipeline')
    const columns = ['New', 'Contacted', 'Proposal', 'Won']
    columns.forEach((name, c) => {
      const x = 178 + c * 190
      rect(ctx, x, 84, 176, h - 104, 12, '#e9eff7')
      text(ctx, name, x + 14, 112, 15, '#14243a', 700)
      for (let i = 0; i < 4 - (c % 3); i += 1) {
        const y = 128 + i * 96
        rect(ctx, x + 10, y, 156, 84, 10, '#ffffff')
        rect(ctx, x + 22, y + 14, 92, 10, 5, '#14243a')
        rect(ctx, x + 22, y + 34, 120, 8, 4, '#c6d3e3')
        rect(ctx, x + 22, y + 58, 52, 12, 6, ['#65a9dd', '#245b91', '#aeb8c6', '#12704f'][c])
      }
    })
  })
}

export function hrTexture() {
  return drawingTexture(960, 600, (ctx, w, h) => {
    appFrame(ctx, w, h, 'Attendance')
    ;[
      ['Present', '42'],
      ['On leave', '5'],
      ['Open roles', '3'],
    ].forEach(([label, value], i) => {
      const x = 178 + i * 256
      rect(ctx, x, 84, 240, 110, 14, '#ffffff')
      text(ctx, label, x + 20, 118, 14, '#62748a')
      text(ctx, value, x + 20, 170, 40, '#102c50', 700)
    })
    rect(ctx, 178, 214, 752, 360, 14, '#ffffff')
    for (let i = 0; i < 6; i += 1) {
      const y = 240 + i * 54
      ctx.beginPath()
      ctx.arc(214, y + 12, 15, 0, Math.PI * 2)
      ctx.fillStyle = i % 2 ? '#bbd8f0' : '#aeb8c6'
      ctx.fill()
      rect(ctx, 244, y + 6, 130 + (i % 3) * 22, 11, 5, '#14243a')
      for (let d = 0; d < 10; d += 1) {
        rect(ctx, 480 + d * 42, y, 30, 26, 6, (d + i * 3) % 11 === 0 ? '#dee7f0' : '#65a9dd')
      }
    }
  })
}

export function analyticsTexture() {
  return drawingTexture(640, 420, (ctx, w, h) => {
    rect(ctx, 0, 0, w, h, 0, '#0d1b30')
    text(ctx, 'Performance', 32, 54, 28, '#ffffff', 700)
    text(ctx, 'SAMPLE', w - 118, 50, 16, '#93c4e8', 700)
    const points = [0.2, 0.28, 0.25, 0.42, 0.38, 0.55, 0.5, 0.68, 0.74, 0.86]
    const at = (i) => [32 + (i * (w - 64)) / (points.length - 1), h - 40 - points[i] * 270]
    ctx.strokeStyle = '#1f3558'
    ctx.lineWidth = 2
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath()
      ctx.moveTo(32, 110 + i * 78)
      ctx.lineTo(w - 32, 110 + i * 78)
      ctx.stroke()
    }
    ctx.beginPath()
    points.forEach((_, i) => (i ? ctx.lineTo(...at(i)) : ctx.moveTo(...at(i))))
    ctx.strokeStyle = '#65a9dd'
    ctx.lineWidth = 6
    ctx.lineJoin = 'round'
    ctx.stroke()
  })
}

export function paletteTexture() {
  return drawingTexture(512, 300, (ctx, w, h) => {
    rect(ctx, 0, 0, w, h, 0, '#ffffff')
    text(ctx, 'Components', 28, 52, 26, '#14243a', 700)
    ;['#102c50', '#245b91', '#65a9dd', '#dcebfa', '#aeb8c6'].forEach((color, i) => {
      rect(ctx, 28 + i * 94, 78, 80, 80, 16, color)
    })
    rect(ctx, 28, 190, 210, 70, 16, '#102c50')
    text(ctx, 'Start a project', 54, 233, 20, '#ffffff', 700)
    rect(ctx, 262, 190, 222, 70, 16, '#f5f8fc')
    rect(ctx, 284, 220, 150, 10, 5, '#aeb8c6')
  })
}

/** A soft radial blot: contact shadows (dark) and bokeh (light). */
export function radialTexture(inner, outer = 'rgba(0,0,0,0)') {
  return drawingTexture(128, 128, (ctx) => {
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    gradient.addColorStop(0, inner)
    gradient.addColorStop(1, outer)
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 128, 128)
  })
}

/** Frees every geometry, material and texture below an object. */
export function disposeObject(root) {
  root.traverse((node) => {
    node.geometry?.dispose()
    const materials = Array.isArray(node.material) ? node.material : [node.material]
    materials.filter(Boolean).forEach((mat) => {
      mat.map?.dispose()
      mat.dispose()
    })
  })
}
