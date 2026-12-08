/**
 * One object per service, each saying what the service is: a browser window, a
 * shopping bag, a pipeline, staff badges, a stack of layers and so on.
 *
 * Every builder returns a group roughly three units wide, centred on origin.
 * `group.userData.animate(t)` moves its parts while the card is hovered; at
 * t = 0 the object is at rest.
 */
import * as THREE from 'three'
import { box, COLORS, material, metal } from './studio.js'

const navy = () => material(COLORS.navy, { roughness: 0.35, metalness: 0.25 })
const blue = () => material(COLORS.blue, { roughness: 0.35, metalness: 0.2 })
const light = () => material(COLORS.light, { roughness: 0.3, metalness: 0.15 })
const white = () => material('#ffffff', { roughness: 0.5 })
const grey = () => material(COLORS.grey, { roughness: 0.4, metalness: 0.4 })

const place = (object, x, y, z) => {
  object.position.set(x, y, z)
  return object
}

const group = (...children) => {
  const g = new THREE.Group()
  if (children.length) g.add(...children)
  return g
}

const disc = (r, depth, mat) => {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, depth, 28), mat)
  mesh.rotation.x = Math.PI / 2
  return mesh
}

const rod = (from, to, r, mat) => {
  const a = new THREE.Vector3(...from)
  const b = new THREE.Vector3(...to)
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 14), mat)
  mesh.position.copy(a).add(b).multiplyScalar(0.5)
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize())
  return mesh
}

function website() {
  const frame = group(
    box(2.7, 1.9, 0.14, white(), 0.1),
    place(box(2.7, 0.34, 0.05, navy(), 0.02), 0, 0.78, 0.09),
  )
  ;[-1.15, -0.98, -0.81].forEach((x) => frame.add(place(disc(0.05, 0.04, light()), x, 0.78, 0.13)))
  const hero = place(box(2.4, 0.7, 0.12, blue(), 0.05), 0, 0.14, 0.14)
  const cards = [-0.82, 0, 0.82].map((x) => place(box(0.72, 0.48, 0.12, light(), 0.06), x, -0.55, 0.14))
  const g = group(frame, hero, ...cards)
  g.userData.animate = (t) => {
    hero.position.z = 0.14 + Math.abs(Math.sin(t * 1.6)) * 0.28
    cards.forEach((card, i) => {
      card.position.z = 0.14 + Math.max(0, Math.sin(t * 3 - i)) * 0.3
    })
  }
  return g
}

function ecommerce() {
  const bag = group(box(1.5, 1.7, 0.75, navy(), 0.1))
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 14, 40, Math.PI), metal())
  bag.add(place(handle, 0, 0.84, 0))
  bag.add(place(box(0.55, 0.55, 0.05, light(), 0.1), 0, -0.05, 0.4))
  bag.position.set(-0.45, -0.1, 0)

  const parcel = group(
    box(0.85, 0.85, 0.85, light(), 0.07),
    box(0.17, 0.87, 0.87, white(), 0.02),
  )
  parcel.position.set(0.95, -0.52, 0.4)
  parcel.rotation.y = -0.4

  const coin = place(disc(0.3, 0.1, metal('#e3c26a')), 0.9, 0.7, 0.2)
  const g = group(bag, parcel, coin)
  g.userData.animate = (t) => {
    coin.position.y = 0.7 + Math.sin(t * 2.4) * 0.18
    coin.rotation.z = t * 3
    parcel.position.y = -0.52 + Math.max(0, Math.sin(t * 2.4)) * 0.22
  }
  return g
}

function crm() {
  const g = group()
  const cards = []
  ;[3, 2, 1].forEach((count, column) => {
    const x = (column - 1) * 1
    g.add(place(box(0.88, 2.2, 0.1, material(COLORS.pale), 0.08), x, 0, 0))
    for (let i = 0; i < count; i += 1) {
      const mat = [blue, light, navy][column]()
      const card = place(box(0.7, 0.48, 0.14, mat, 0.06), x, 0.68 - i * 0.6, 0.13)
      g.add(card)
      cards.push(card)
    }
  })
  const mover = cards[2]
  const home = mover.position.clone()
  g.userData.animate = (t) => {
    // One lead travels down the pipeline and comes back round.
    const step = (t * 0.7) % 1
    const swing = Math.sin(step * Math.PI)
    mover.position.set(home.x + step * 2 * Math.min(1, t * 4), home.y, home.z + swing * 0.4)
  }
  return g
}

function person(mat) {
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), mat)
  head.position.y = 0.22
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 0.14, 6, 20), mat)
  body.rotation.z = Math.PI / 2
  body.position.y = -0.22
  return group(head, body)
}

function hrm() {
  const badges = [
    [-0.75, -0.15, -0.35, 0.18, light],
    [0.75, -0.15, -0.35, -0.18, grey],
    [0, 0.05, 0.25, 0, navy],
  ].map(([x, y, z, turn, tone]) => {
    const badge = group(
      box(1.15, 1.65, 0.12, white(), 0.12),
      place(person(tone()), 0, 0.18, 0.18),
      place(box(0.72, 0.1, 0.05, tone(), 0.02), 0, -0.45, 0.08),
      place(box(0.5, 0.07, 0.05, grey(), 0.02), 0, -0.63, 0.08),
      place(box(0.3, 0.12, 0.14, metal(), 0.03), 0, 0.86, 0),
    )
    badge.position.set(x, y, z)
    badge.rotation.y = turn
    return badge
  })
  const g = group(...badges)
  g.userData.animate = (t) => {
    badges.forEach((badge, i) => {
      badge.position.y = (i === 2 ? 0.05 : -0.15) + Math.sin(t * 2 + i * 2) * 0.1 * Math.min(1, t * 2)
    })
  }
  return g
}

function customSoftware() {
  const layers = [navy, blue, light, white].map((tone, i) => {
    const layer = group(box(1.9, 0.2, 1.4, tone(), 0.08))
    layer.add(place(box(0.4, 0.06, 0.3, metal(), 0.02), -0.5 + (i % 3) * 0.45, 0.13, 0.25))
    layer.position.y = -0.7 + i * 0.45
    return layer
  })
  const g = group(...layers)
  g.rotation.y = 0.5
  g.userData.animate = (t) => {
    const open = Math.min(1, t * 2)
    layers.forEach((layer, i) => {
      layer.position.y = -0.7 + i * (0.45 + 0.18 * open)
      layer.rotation.y = Math.sin(t * 1.5 + i * 0.7) * 0.18 * open
    })
    g.position.y = -0.27 * open
  }
  return g
}

function digitalSolutions() {
  const bars = [0.5, 0.85, 1.2, 1.65].map((h, i) =>
    place(box(0.42, h, 0.42, i % 2 ? blue() : light(), 0.07), -0.9 + i * 0.58, -0.9 + h / 2, -0.2),
  )
  const lens = group(
    new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.09, 16, 48), metal()),
    disc(
      0.52,
      0.04,
      material('#cfe6fa', { transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0.3 }),
    ),
    rod([0.4, -0.4, 0], [0.95, -0.95, 0], 0.1, navy()),
  )
  lens.position.set(-0.15, 0.35, 0.55)
  const g = group(...bars, lens)
  g.userData.animate = (t) => {
    lens.position.x = -0.15 + Math.sin(t * 1.4) * 0.55
    lens.position.y = 0.35 + Math.sin(t * 2.8) * 0.14
  }
  return g
}

function mern() {
  const at = [
    [-0.8, 0.7, 0],
    [0.8, 0.7, 0],
    [0.8, -0.7, 0],
    [-0.8, -0.7, 0],
  ]
  const blocks = [material('#12704f', { roughness: 0.35 }), grey(), light(), navy()].map((mat, i) =>
    place(box(0.75, 0.75, 0.75, mat, 0.14), ...at[i]),
  )
  const links = at.map((point, i) => rod(point, at[(i + 1) % 4], 0.055, metal()))
  const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), material('#93c4e8', { emissive: '#245b91' }))
  pulse.position.set(0, 0.7, 0)
  const g = group(...links, ...blocks, pulse)
  g.userData.animate = (t) => {
    const lap = (t * 1.1) % 4
    const i = Math.floor(lap)
    const a = at[i]
    const b = at[(i + 1) % 4]
    const f = lap - i
    pulse.position.set(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 0.1)
    blocks.forEach((block, n) => {
      block.rotation.y = n === i ? f * (Math.PI / 2) : 0
    })
  }
  return g
}

function ai() {
  const core = place(
    box(0.85, 0.85, 0.2, material(COLORS.light, { emissive: '#17456f', metalness: 0.5 }), 0.1),
    0,
    0,
    0.2,
  )
  const chip = group(box(1.65, 1.65, 0.24, navy(), 0.12), core)
  for (let i = 0; i < 5; i += 1) {
    const o = -0.6 + i * 0.3
    ;[
      [o, 1.02, 0.11, 0.4],
      [o, -1.02, 0.11, 0.4],
      [1.02, o, 0.4, 0.11],
      [-1.02, o, 0.4, 0.11],
    ].forEach(([x, y, w, h]) => chip.add(place(box(w, h, 0.08, metal('#c9d4e3'), 0.03), x, y, 0)))
  }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.025, 10, 80), light())
  const node = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), blue())
  const orbit = group(ring, place(node, 1.5, 0, 0))
  orbit.rotation.x = 1.1
  const g = group(chip, orbit)
  g.userData.animate = (t) => {
    core.position.z = 0.2 + Math.abs(Math.sin(t * 2.2)) * 0.22
    orbit.rotation.z = t * 1.4
  }
  return g
}

function uiux() {
  const board = group(
    box(2.3, 1.75, 0.1, white(), 0.08),
    place(box(0.85, 1.25, 0.08, material(COLORS.pale), 0.06), -0.55, 0, 0.1),
    place(box(0.8, 0.28, 0.1, navy(), 0.1), 0.5, -0.45, 0.11),
    place(box(0.8, 0.1, 0.06, grey(), 0.03), 0.5, 0.45, 0.09),
    place(box(0.6, 0.1, 0.06, grey(), 0.03), 0.4, 0.2, 0.09),
    place(disc(0.19, 0.1, light()), -0.55, 0.25, 0.17),
  )
  const nib = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.35, 24), metal())
  nib.rotation.x = Math.PI
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.25, 24), blue())
  const pen = group(place(nib, 0, -0.8, 0), barrel)
  pen.position.set(0.85, 0.25, 0.75)
  pen.rotation.z = -0.6
  const g = group(board, pen)
  g.userData.animate = (t) => {
    pen.position.x = 0.85 - (1 - Math.cos(t * 2)) * 0.45
    pen.position.y = 0.25 + Math.sin(t * 4) * 0.14
  }
  return g
}

function branding() {
  const swatches = [COLORS.navy, COLORS.blue, COLORS.light, COLORS.pale, COLORS.grey].map(
    (color, i) => {
      const blade = group(
        place(box(0.62, 2, 0.08, material(color, { roughness: 0.4 }), 0.1), 0, 0.85, 0),
      )
      blade.position.set(0, -0.95, i * 0.1)
      blade.rotation.z = 0.8 - i * 0.4
      return blade
    },
  )
  const pin = place(disc(0.13, 0.16, metal()), 0, -0.95, 0.52)
  const g = group(...swatches, pin)
  g.userData.animate = (t) => {
    const spread = 1 + Math.sin(t * 2) * 0.35
    swatches.forEach((blade, i) => {
      blade.rotation.z = (0.8 - i * 0.4) * spread
    })
  }
  return g
}

function seo() {
  const rows = [0, 1, 2].map((i) => {
    const row = group(
      box(2.3, 0.5, 0.16, i === 0 ? navy() : white(), 0.1),
      place(disc(0.12, 0.08, i === 0 ? light() : grey()), -0.85, 0, 0.12),
      place(box(1.2, 0.09, 0.06, i === 0 ? white() : grey(), 0.03), 0.12, 0.07, 0.1),
      place(box(0.8, 0.07, 0.06, light(), 0.03), -0.08, -0.11, 0.1),
    )
    row.position.y = 0.65 - i * 0.65
    return row
  })
  const arrow = group(
    rod([0, -0.6, 0], [0, 0.35, 0], 0.09, metal()),
    place(new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.45, 24), blue()), 0, 0.55, 0),
  )
  arrow.position.set(1.4, 0.1, 0.4)
  const g = group(...rows, arrow)
  g.userData.animate = (t) => {
    // The result at the bottom climbs past the others to the top.
    const climb = (1 - Math.cos(t * 1.8)) / 2
    rows[2].position.set(0, -0.65 + climb * 1.3, Math.sin(climb * Math.PI) * 0.55)
    rows[0].position.y = 0.65 - climb * 0.65
    rows[1].position.y = -climb * 0.65
    arrow.position.y = 0.1 + climb * 0.25
  }
  return g
}

export const SERVICE_MODELS = {
  'seo-services': seo,
  'website-development': website,
  'ecommerce-development': ecommerce,
  'crm-development': crm,
  'hrm-development': hrm,
  'custom-software-development': customSoftware,
  'digital-solutions': digitalSolutions,
  'mern-stack-development': mern,
  'ai-integration-automation': ai,
  'ui-ux-design': uiux,
  'digital-branding': branding,
}
