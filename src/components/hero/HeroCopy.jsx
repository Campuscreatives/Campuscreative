import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Magnetic from '../ui/Magnetic.jsx'

const EASE = [0.22, 1, 0.36, 1]

const PROOF = [
  'MERN Stack, built to be handed over',
  'Fast on a phone on mobile data',
  'Search ready from the first day',
]

/** The opening words and calls to action, shared by every version of the hero. */
export default function HeroCopy() {
  const reduceMotion = useReducedMotion()

  const rise = (delay) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  })

  return (
    <div className="max-w-xl">
      <motion.p
        {...rise(0)}
        className="inline-flex items-center gap-3 font-display text-[0.6875rem] font-semibold tracking-[0.18em] text-brand-200 uppercase"
      >
        <span className="h-px w-8 bg-brand-400" aria-hidden="true" />
        An independent studio in Coimbatore
      </motion.p>

      <motion.h1
        {...rise(0.08)}
        className="mt-6 font-display text-[clamp(2.3rem,min(4.1vw,7vh),3.9rem)] leading-[1] font-extrabold tracking-[-0.025em] text-balance text-white uppercase"
      >
        We build digital experiences that move businesses{' '}
        <span className="text-brand-300">forward.</span>
      </motion.h1>

      <motion.p
        {...rise(0.18)}
        className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-brand-100/75"
      >
        From high-performing websites to intelligent digital solutions, we turn ambitious
        ideas into meaningful digital experiences.
      </motion.p>

      <motion.div {...rise(0.26)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Magnetic>
          <Button to="/portfolio" size="lg" variant="onDark">
            Explore Our Work
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Magnetic>
        <Magnetic strength={0.2}>
          <Button to="/contact" size="lg" variant="onDarkOutline">
            Start a Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Magnetic>
      </motion.div>

      <motion.ul
        {...rise(0.4)}
        className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[0.8125rem] text-brand-100/60"
      >
        {PROOF.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <Check className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
            {item}
          </li>
        ))}
      </motion.ul>
    </div>
  )
}
