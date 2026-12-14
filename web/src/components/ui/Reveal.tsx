import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type Props = {
  children: ReactNode
  className?: string
  /** Position inside its row/group. Delays shrink as the index grows (a wave, not a queue). */
  index?: number
}

// Non-uniform, capped stagger: 0, 50, 90 ms. Never makes a later item wait on a long queue.
const STEPS = [0, 0.05, 0.09] as const

/**
 * One-shot scroll reveal for static content (not clickable, so no hover lift / press scale).
 * transform + opacity only. Reduced motion: fade only, no movement.
 */
export function Reveal({ children, className = '', index = 0 }: Props) {
  const reduced = usePrefersReducedMotion()
  const delay = STEPS[Math.min(index, STEPS.length - 1)]

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{
        duration: reduced ? 0.2 : 0.45,
        delay: reduced ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
