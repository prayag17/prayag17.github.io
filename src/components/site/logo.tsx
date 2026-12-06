import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"
import { LOGO_PATH, LOGO_VIEWBOX } from "./logo-paths"

type LogoProps = {
  /** Write the signature in with a moving pen. When false it renders finished. */
  draw?: boolean
  /** Seconds before the pen touches down. */
  delay?: number
  /** Seconds for the whole word. */
  duration?: number
  /** Stroke width in viewBox units (the word is about 2100 units wide). */
  weight?: number
  className?: string
  onDrawn?: () => void
}

/**
 * The "Prayag" signature: one unbroken, round-capped line written out by a pen
 * that eases in, keeps a steady pace and settles at the end of the flourish.
 */
export function Logo({ draw = true, delay = 0, duration = 2.4, weight = 30, className, onDrawn }: LogoProps) {
  const reduce = useReducedMotion()
  const animate = draw && !reduce

  return (
    <svg viewBox={LOGO_VIEWBOX} role="img" aria-label="Prayag" className={cn("block h-auto overflow-visible", className)}>
      <motion.path
        d={LOGO_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth={weight}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animate ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          pathLength: { delay, duration, ease: [0.42, 0, 0.3, 1] },
          opacity: { delay, duration: 0.01 },
        }}
        onAnimationComplete={onDrawn}
      />
    </svg>
  )
}
