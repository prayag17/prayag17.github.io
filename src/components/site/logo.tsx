import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"
import { LOGO_STROKES, LOGO_VIEWBOX } from "./logo-paths"

type LogoProps = {
  /** Write the signature in with a moving pen. When false it renders finished. */
  draw?: boolean
  /** Seconds before the pen touches down. */
  delay?: number
  /** Seconds for the whole word. Each stroke gets time in proportion to its length. */
  duration?: number
  /** Stroke width in viewBox units (the word is about 3000 units wide). */
  weight?: number
  className?: string
  onDrawn?: () => void
}

const TOTAL = LOGO_STROKES.reduce((sum, s) => sum + s.length, 0)
const LIFT = 0.06 // seconds the pen is off the paper between strokes

/**
 * The "Prayag" signature as one continuous hand: thick, round-capped strokes
 * written out at a steady pen speed, in the spirit of a handwritten "hello".
 */
export function Logo({
  draw = true,
  delay = 0,
  duration = 2.4,
  weight = 40,
  className,
  onDrawn,
}: LogoProps) {
  const reduce = useReducedMotion()
  const animate = draw && !reduce
  const writing = duration - LIFT * (LOGO_STROKES.length - 1)

  const timings = LOGO_STROKES.reduce<{ delay: number; duration: number }[]>((acc, s) => {
    const prev = acc.at(-1)
    const start = prev ? prev.delay + prev.duration + LIFT : delay
    return [...acc, { delay: start, duration: (s.length / TOTAL) * writing }]
  }, [])
  const last = LOGO_STROKES.length - 1

  return (
    <svg viewBox={LOGO_VIEWBOX} role="img" aria-label="Prayag" className={cn("block h-auto overflow-visible", className)}>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={weight}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {LOGO_STROKES.map((s, i) => (
          <motion.path
            key={i}
            d={s.d}
            initial={animate ? { pathLength: 0, opacity: 0 } : false}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: {
                delay: timings[i].delay,
                duration: timings[i].duration,
                // The pen eases in on the first stroke and settles on the last.
                ease: i === 0 ? "easeIn" : i === last ? "easeOut" : "linear",
              },
              opacity: { delay: timings[i].delay, duration: 0.01 },
            }}
            onAnimationComplete={i === last ? onDrawn : undefined}
          />
        ))}
      </g>
    </svg>
  )
}
