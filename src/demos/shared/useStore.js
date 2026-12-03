import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * State helpers for the product demos.
 *
 * Two things live here:
 *
 *   usePersistentState  state that survives a page reload, so a visitor can
 *                       add a lead, close the tab and find it still there.
 *   useLiveFeed         a ticking feed of activity, used by the "live" panel
 *                       in each demo.
 *
 * Everything is namespaced under `cc-demo:` in localStorage, so demo state can
 * never be confused with anything the real site stores, and can be wiped by
 * clearing site data.
 */

const PREFIX = 'cc-demo:'

function readStored(key) {
  if (typeof window === 'undefined') return undefined
  try {
    const raw = window.localStorage.getItem(PREFIX + key)
    if (raw === null) return undefined
    return JSON.parse(raw)
  } catch {
    // A corrupt or unreadable entry should never stop the demo from running.
    return undefined
  }
}

function writeStored(key, value) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // Private browsing, or the quota is full. The demo still works in memory.
  }
}

/**
 * `useState` that mirrors into localStorage.
 *
 * `version` is part of the key, so a change to the shape of the seeded data
 * can invalidate old stored copies without a manual cleanup.
 */
export function usePersistentState(key, initialValue, version = 1) {
  const storageKey = `${key}:v${version}`
  const [state, setState] = useState(() => {
    const stored = readStored(storageKey)
    if (stored === undefined) {
      return typeof initialValue === 'function' ? initialValue() : initialValue
    }
    return stored
  })

  useEffect(() => {
    writeStored(storageKey, state)
  }, [storageKey, state])

  return [state, setState]
}

/** Removes every demo entry from local storage. */
export function clearDemoState() {
  if (typeof window === 'undefined') return
  const keys = []
  for (let index = 0; index < window.localStorage.length; index += 1) {
    const key = window.localStorage.key(index)
    if (key?.startsWith(PREFIX)) keys.push(key)
  }
  keys.forEach((key) => window.localStorage.removeItem(key))
}

/**
 * A feed of activity that adds an entry on a timer.
 *
 * This is a simulation, and the UI that renders it says so. It exists so the
 * demo behaves like an application that is being used, rather than a static
 * screenshot.
 *
 * `generate` receives the current feed and returns the next entry, or null to
 * skip this tick.
 */
export function useLiveFeed({ generate, intervalMs = 5200, limit = 12, enabled = true }) {
  const [items, setItems] = useState([])
  const generatorRef = useRef(generate)
  generatorRef.current = generate

  useEffect(() => {
    if (!enabled) return undefined

    const tick = () => {
      setItems((current) => {
        const next = generatorRef.current?.(current)
        if (!next) return current
        return [next, ...current].slice(0, limit)
      })
    }

    const id = window.setInterval(tick, intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs, limit, enabled])

  return items
}

/**
 * A delayed boolean, used to hold a loading state for long enough to be
 * legible rather than a flicker.
 */
export function useDelayedFlag(value, delay = 550) {
  const [settled, setSettled] = useState(false)

  useEffect(() => {
    if (value) {
      setSettled(false)
      return undefined
    }
    const id = window.setTimeout(() => setSettled(true), delay)
    return () => window.clearTimeout(id)
  }, [value, delay])

  return settled
}

/**
 * A stable id generator, for records created during a session.
 */
export function useIdFactory(prefix = 'rec') {
  const counter = useRef(0)
  return useCallback(() => {
    counter.current += 1
    return `${prefix}-${Date.now().toString(36)}-${counter.current.toString(36)}`
  }, [prefix])
}
