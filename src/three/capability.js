/**
 * What this device can be asked to draw.
 *
 *   'high'  desktop: the full pinned scene, shadows, more particles
 *   'low'   phones, tablets, modest machines: a smaller scene
 *   'none'  no WebGL, data saver, or `?webgl=off`: the CSS fallback
 *
 * Deliberately free of any three.js import, so asking the question costs
 * nothing.
 */
let cached

function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

export function getTier() {
  if (typeof window === 'undefined') return 'none'
  if (cached) return cached

  const forced = new URLSearchParams(window.location.search).get('webgl')
  const nav = window.navigator

  if (forced === 'off' || nav.connection?.saveData || !hasWebGL()) {
    cached = 'none'
  } else if (
    window.innerWidth < 1024 ||
    window.matchMedia('(pointer: coarse)').matches ||
    (nav.deviceMemory && nav.deviceMemory < 4) ||
    (nav.hardwareConcurrency && nav.hardwareConcurrency < 4)
  ) {
    cached = 'low'
  } else {
    cached = 'high'
  }

  return cached
}
