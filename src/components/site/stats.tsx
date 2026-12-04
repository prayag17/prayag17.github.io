import { motion } from "motion/react"
import CountUp from "@/components/reactbits/CountUp"
import { stats } from "@/data/site"
import { reveal } from "./section"

export function Stats() {
  return (
    <section aria-label="Open source in numbers" className="mx-auto max-w-6xl px-6 sm:px-10">
      <motion.dl
        {...reveal}
        className="grid grid-cols-2 overflow-hidden rounded-2xl bg-border ring-1 ring-border lg:grid-cols-4 [&>div]:bg-background"
        style={{ gap: 1 }}
      >
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-2 p-6 sm:p-8">
            <dt className="order-2 text-sm leading-snug text-pretty text-muted-foreground">{s.label}</dt>
            <dd className="order-1 text-4xl font-semibold tracking-[-0.04em] tabular-nums sm:text-5xl">
              <CountUp to={s.value} duration={2} separator="," trigger="view" />
              <span className="text-brand">{s.suffix}</span>
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  )
}
