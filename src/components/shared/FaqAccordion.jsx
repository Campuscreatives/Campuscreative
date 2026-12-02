import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Plus } from 'lucide-react'
import { cn } from '../../lib/cn.js'

/**
 * Accessible FAQ accordion.
 *
 * Uses a button per question with `aria-expanded` and `aria-controls`, and
 * keeps the panel mounted only while open so hidden content is not read by
 * assistive technology.
 */
export default function FaqAccordion({ items = [], className, defaultOpen = null }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)
  const reduceMotion = useReducedMotion()

  if (!items.length) return null

  return (
    <div className={cn('divide-y divide-line overflow-hidden rounded-card border border-line bg-white', className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const panelId = `faq-panel-${index}`
        const buttonId = `faq-button-${index}`

        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-brand-50/50 sm:px-6"
              >
                <span className="font-display text-[0.9375rem] leading-snug font-semibold text-ink sm:text-base">
                  {item.q}
                </span>
                <span
                  className={cn(
                    'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300',
                    isOpen
                      ? 'rotate-45 border-brand-600 bg-brand-600 text-white'
                      : 'border-line text-ink-soft',
                  )}
                  aria-hidden="true"
                >
                  <Plus className="h-3.5 w-3.5" />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-[0.9375rem] leading-relaxed text-ink-soft sm:px-6 sm:pb-6">
                    {item.a}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
