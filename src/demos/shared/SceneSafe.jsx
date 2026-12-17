import { Component } from 'react'

/**
 * Checks whether WebGL is available in the current context.
 * Returns false in sandboxed iframes, restricted environments, and older
 * hardware where WebGL is blocked.
 */
export function canUseWebGL() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

/**
 * ErrorBoundary that catches Three.js / R3F failures (WebGL context errors,
 * shader compilation errors, etc.) and renders a fallback instead of crashing
 * the whole demo page.
 */
export class WebGLBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    // Log for debugging without re-throwing
    if (typeof console !== 'undefined') {
      console.warn('[WebGLBoundary] 3D scene failed:', error?.message ?? error)
    }
  }

  render() {
    if (this.state.failed) return this.props.fallback ?? null
    return this.props.children
  }
}
