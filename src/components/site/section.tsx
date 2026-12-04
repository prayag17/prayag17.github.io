import type { ReactNode } from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

export const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
}

/**
 * Editorial section: a narrow label column on the left, the content on the right.
 * On small screens the label sits above.
 */
export function Section({
  id,
  label,
  aside,
  children,
  className,
}: {
  id: string
  label: string
  /** A line or two under the label, e.g. a date range. */
  aside?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn("mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:px-10 md:py-28", className)}>
      <div className="grid gap-8 md:grid-cols-12 md:gap-10">
        <motion.header {...reveal} className="flex flex-col gap-1 md:col-span-3 md:sticky md:top-24 md:self-start">
          <h2 className="text-sm font-medium text-foreground">{label}</h2>
          {aside && <p className="text-sm text-muted-foreground">{aside}</p>}
        </motion.header>
        <div className="md:col-span-9">{children}</div>
      </div>
    </section>
  )
}
