/**
 * Hardware, built in code with physically based materials. Rounded, bevelled
 * geometry catches the studio lights the way a machined device does, and
 * costs a fraction of a downloaded model.
 */
import * as THREE from 'three'
import { box, COLORS, material, metal, screen } from './studio.js'

export function monitor(texture) {
  const group = new THREE.Group()

  const body = box(4.4, 2.72, 0.14, metal('#3a475b'), 0.08)
  const bezel = box(4.3, 2.62, 0.03, material('#080b11', { roughness: 0.25 }), 0.05)
  bezel.position.z = 0.07
  const display = screen(texture, 4.16, 2.46)
  display.position.set(0, 0.01, 0.087)

  const neck = box(0.42, 0.95, 0.1, metal(), 0.04)
  neck.position.set(0, -1.75, -0.12)
  const foot = box(1.5, 0.07, 0.85, metal(), 0.035)
  foot.position.set(0, -2.21, 0.05)

  group.add(body, bezel, display, neck, foot)
  return group
}

export function laptop(texture) {
  const group = new THREE.Group()

  const base = box(2.7, 0.1, 1.8, metal(), 0.045)
  const deck = box(2.3, 0.012, 0.9, material(COLORS.graphite, { roughness: 0.6 }), 0.005)
  deck.position.set(0, 0.052, -0.22)
  const pad = box(0.78, 0.012, 0.46, metal('#8d98a8'), 0.005)
  pad.position.set(0, 0.052, 0.56)

  const lid = new THREE.Group()
  const shell = box(2.7, 1.74, 0.06, metal(), 0.05)
  const bezel = box(2.62, 1.66, 0.012, material('#080b11', { roughness: 0.25 }), 0.005)
  bezel.position.z = 0.032
  const display = screen(texture, 2.5, 1.54)
  display.position.z = 0.04
  lid.add(shell, bezel, display)
  lid.position.set(0, 0.87, -0.93)
  lid.rotation.x = -0.12

  group.add(base, deck, pad, lid)
  return group
}

export function phone(texture) {
  const group = new THREE.Group()
  const body = box(1.04, 2.14, 0.1, metal('#4a586d'), 0.14)
  const face = box(0.99, 2.09, 0.02, material('#06080d', { roughness: 0.15 }), 0.01)
  face.position.z = 0.047
  const display = screen(texture, 0.93, 2.01, 0.11)
  display.position.z = 0.06
  const island = box(0.28, 0.08, 0.01, material('#000000', { roughness: 0.2 }), 0.004)
  island.position.set(0, 0.92, 0.064)
  group.add(body, face, display, island)
  return group
}

export function tablet(texture) {
  const group = new THREE.Group()
  const body = box(2.5, 1.66, 0.09, metal('#8d98a8'), 0.1)
  const face = box(2.44, 1.6, 0.02, material('#06080d', { roughness: 0.2 }), 0.01)
  face.position.z = 0.042
  const display = screen(texture, 2.3, 1.46, 0.06)
  display.position.z = 0.055
  group.add(body, face, display)
  return group
}

/** A floating interface card with a little thickness. */
export function panel(texture, w, h) {
  const group = new THREE.Group()
  const slab = box(w + 0.08, h + 0.08, 0.06, material(COLORS.pale, { roughness: 0.3 }), 0.03)
  const display = screen(texture, w, h, 0.08)
  display.position.z = 0.035
  group.add(slab, display)
  return group
}

/** An arc of the CC mark, in the SVG's own 100x100 coordinates. */
class ArcCurve3 extends THREE.Curve {
  constructor(cx, cy, r, from, sweep) {
    super()
    Object.assign(this, { cx, cy, r, from, sweep })
  }

  getPoint(t, target = new THREE.Vector3()) {
    const a = THREE.MathUtils.degToRad(this.from + this.sweep * t)
    return target.set(
      (this.cx + this.r * Math.cos(a) - 50) / 50,
      -(this.cy + this.r * Math.sin(a) - 50) / 50,
      0,
    )
  }
}

/** The CampusCreatives "linked crescents" mark as a solid brushed object. */
export function ccMark() {
  const group = new THREE.Group()
  const mat = material(COLORS.light, { metalness: 0.65, roughness: 0.25 })
  const radius = 0.12

  const curves = [new ArcCurve3(36, 36, 21, -45, -270), new ArcCurve3(62, 62, 15.77, -135, 260)]
  curves.forEach((curve) => {
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, radius, 20), mat)
    tube.castShadow = true
    group.add(tube)
    ;[0, 1].forEach((t) => {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(radius, 20, 14), mat)
      cap.position.copy(curve.getPoint(t))
      group.add(cap)
    })
  })

  return group
}
