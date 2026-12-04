import { motion, useReducedMotion, type Transition } from "motion/react"
import { cn } from "@/lib/utils"
import { LOGO_PATHS, LOGO_VIEWBOX } from "./logo-paths"

type LogoProps = {
  /** Draw the signature in, glyph by glyph. When false it renders fully drawn. */
  draw?: boolean
  /** Seconds before the first stroke starts. */
  delay?: number
  /** Seconds each glyph takes to trace. */
  glyphDuration?: number
  /** Seconds between glyph starts. */
  stagger?: number
  className?: string
  onDrawn?: () => void
}

const ease: Transition["ease"] = [0.65, 0, 0.35, 1]

/**
 * The "Prayag" signature: each glyph outline is traced as a line,
 * then the ink fills in behind it.
 */
export function Logo({
  draw = true,
  delay = 0,
  glyphDuration = 0.9,
  stagger = 0.22,
  className,
  onDrawn,
}: LogoProps) {
  const reduce = useReducedMotion()
  const animate = draw && !reduce
  const strokeEnd = delay + stagger * (LOGO_PATHS.length - 1) + glyphDuration

  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      role="img"
      aria-label="Prayag"
      className={cn("block h-auto overflow-visible", className)}
    >
      {LOGO_PATHS.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="currentColor"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          fill="currentColor"
          initial={animate ? { pathLength: 0, fillOpacity: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, fillOpacity: 1, opacity: 1 }}
          transition={{
            pathLength: { delay: delay + i * stagger, duration: glyphDuration, ease },
            opacity: { delay: delay + i * stagger, duration: 0.01 },
            fillOpacity: { delay: strokeEnd - 0.15 + i * 0.05, duration: 0.6, ease: "easeOut" },
          }}
          onAnimationComplete={i === LOGO_PATHS.length - 1 ? onDrawn : undefined}
        />
      ))}
    </svg>
  )
}
