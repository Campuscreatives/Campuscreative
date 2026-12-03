import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { cn } from '../../lib/cn.js'

/**
 * Toasts.
 *
 * Used to confirm that an action in the demo actually did something. Every
 * message is written in the past tense, because the demo state changes
 * instantly and there is nothing to wait for.
 */

const ToastContext = createContext(null)

const TONES = {
  success: { bar: 'bg-[#12704F]', icon: 'M20 6 9 17l-5-5' },
  info: { bar: 'bg-brand-600', icon: 'M12 16v-4M12 8h.01' },
  warning: { bar: 'bg-[#A35C00]', icon: 'M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z' },
  error: { bar: 'bg-[#B42318]', icon: 'M18 6 6 18M6 6l12 12' },
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const toast = useCallback(
    (message, tone = 'success', title) => {
      idRef.current += 1
      const id = idRef.current
      setToasts((current) => [...current, { id, message, tone, title }])
      window.setTimeout(() => dismiss(id), 3600)
      return id
    },
    [dismiss],
  )

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss])

  return (
    <ToastContext.Provider value={value}>
      {children}
      {typeof document !== 'undefined'
        ? createPortal(
            <div
              className="pointer-events-none fixed inset-x-0 bottom-4 z-[300] flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:items-end"
              aria-live="polite"
              aria-atomic="false"
            >
              <AnimatePresence initial={false}>
                {toasts.map((item) => {
                  const tone = TONES[item.tone] ?? TONES.info
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="pointer-events-auto flex w-full max-w-sm items-start gap-3 overflow-hidden rounded-xl border border-line bg-white shadow-lift"
                    >
                      <span className={cn('w-1 shrink-0 self-stretch', tone.bar)} aria-hidden="true" />
                      <div className="min-w-0 flex-1 py-3 pr-2">
                        {item.title ? (
                          <p className="font-display text-sm font-bold text-ink">{item.title}</p>
                        ) : null}
                        <p className="text-sm leading-relaxed text-ink-soft">{item.message}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => dismiss(item.id)}
                        aria-label="Dismiss"
                        className="mr-2 mt-2.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-ink-faint transition-colors hover:bg-brand-50 hover:text-brand-700"
                      >
                        <svg
                          className="h-3.5 w-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                      </button>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>,
            document.body,
          )
        : null}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used inside a ToastProvider')
  }
  return context
}
