import { useEffect, useRef, useState } from "react"
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react"
import { Logo } from "./logo"

const DRAW_SECONDS = 2.4
const OUTRO = { duration: 1, ease: [0.76, 0, 0.24, 1] as const }

/**
 * Full-screen intro: the signature writes itself and a counter runs to 100.
 * Then the panel lifts like a curtain while the signature flies into the
 * header slot (#header-logo), where the real header logo takes over.
 */
export function Loader({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const reduce = useReducedMotion()
  const progress = useMotionValue(0)
  const percent = useTransform(progress, (v) => Math.round(v).toString().padStart(3, "0"))
  const barScale = useTransform(progress, [0, 100], [0, 1])
  const [drawn, setDrawn] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const logoRef = useRef<HTMLDivElement>(null)
  const cbs = useRef({ onReveal, onDone })
  useEffect(() => {
    cbs.current = { onReveal, onDone }
  })

  useEffect(() => {
    let cancelled = false
    document.documentElement.style.overflow = "hidden"
    const run = animate(progress, 100, {
      duration: reduce ? 0.6 : DRAW_SECONDS + 0.5,
      ease: [0.7, 0, 0.3, 1],
    })

    const outro = async () => {
      await Promise.all([run.then(() => undefined), document.fonts?.ready])
      if (cancelled) return
      await new Promise((r) => setTimeout(r, reduce ? 0 : 300))
      if (cancelled) return

      window.scrollTo(0, 0)
      setLeaving(true)
      cbs.current.onReveal()

      const el = logoRef.current
      const target = document.getElementById("header-logo")
      if (el && target && !reduce) {
        const from = el.getBoundingClientRect()
        const to = target.getBoundingClientRect()
        await animate(
          el,
          { x: to.left - from.left, y: to.top - from.top, scale: to.width / from.width },
          OUTRO,
        )
      } else {
        await new Promise((r) => setTimeout(r, 300))
      }
      if (!cancelled) cbs.current.onDone()
    }
    outro()

    return () => {
      cancelled = true
      run.stop()
      document.documentElement.style.overflow = ""
    }
  }, [progress, reduce])

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center" aria-busy="true" aria-label="Loading">
      {/* The panel lifts away like a curtain. */}
      <motion.div
        className="absolute inset-0 bg-background"
        initial={false}
        animate={{ clipPath: leaving ? "inset(0 0 100% 0)" : "inset(0 0 0% 0)" }}
        transition={OUTRO}
      />
      <motion.div
        aria-hidden
        className="dither-dots absolute inset-0 text-foreground/[0.07] [mask-image:radial-gradient(closest-side,#000,transparent)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: leaving ? 0.4 : 0.8 }}
      />

      <div className="relative flex w-[min(78vw,560px)] flex-col items-center gap-10">
        <div ref={logoRef} className="w-full origin-top-left text-foreground">
          <Logo draw delay={0.15} glyphDuration={0.95} stagger={0.24} onDrawn={() => setDrawn(true)} />
        </div>
        <motion.div className="h-px w-40 overflow-hidden bg-border" animate={{ opacity: leaving ? 0 : 1 }} transition={{ duration: 0.2 }}>
          <motion.div className="h-full origin-left bg-brand" style={{ scaleX: barScale }} />
        </motion.div>
      </div>

      <motion.div
        className="absolute inset-x-6 bottom-6 flex items-end justify-between text-xs text-muted-foreground sm:inset-x-10 sm:bottom-8"
        animate={leaving ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <span className="tracking-[0.2em] uppercase">{drawn ? "Ready" : "Portfolio"}</span>
        <motion.span className="font-medium tracking-widest text-foreground tabular-nums">{percent}</motion.span>
      </motion.div>
    </div>
  )
}
