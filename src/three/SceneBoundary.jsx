import { Component, Suspense } from 'react'

/**
 * Keeps a 3D scene from ever taking the page down: while it loads, or if the
 * chunk or the WebGL context fails, the fallback is shown instead.
 */
export default class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onError?.()
  }

  render() {
    const { children, fallback = null } = this.props
    if (this.state.failed) return fallback
    return <Suspense fallback={fallback}>{children}</Suspense>
  }
}
