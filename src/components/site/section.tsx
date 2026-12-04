import type { ReactNode } from "react"
import { motion } from "motion/react"
import DecryptedText from "@/components/reactbits/DecryptedText"
import { cn } from "@/lib/utils"

export const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
}

export function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
  className,
}: {
  id: string
  index: string
  label: string
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn("mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-10 sm:py-32", className)}>
      <motion.div {...reveal} className="mb-14 flex flex-col gap-5">
        <div className="flex items-center gap-4 text-xs tracking-[0.22em] text-muted-foreground uppercase">
          <span className="text-brand tabular-nums">{index}</span>
          <DecryptedText text={label} animateOn="view" sequential revealDirection="start" speed={40} encryptedClassName="text-muted-foreground/40" />
          <div className="dither-rule flex-1" />
        </div>
        <h2 className="max-w-3xl text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance">
          {title}
        </h2>
        {intro && <p className="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground">{intro}</p>}
      </motion.div>
      {children}
    </section>
  )
}
