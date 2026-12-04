import { motion } from "motion/react"
import { timeline } from "@/data/site"
import { Section } from "./section"

export function Journey() {
  return (
    <Section id="journey" index="03" label="Journey" title="Seven years of shipping in public.">
      <ol className="relative flex flex-col">
        {/* The spine, drawn as dither dots. */}
        <div aria-hidden className="absolute top-2 bottom-2 left-[5px] w-0.5 bg-border [mask-image:linear-gradient(#000_50%,transparent_50%)] [mask-size:2px_4px] sm:left-[calc(9rem+5px)]" />
        {timeline.map((item, i) => (
          <motion.li
            key={item.title}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="group relative grid gap-1 py-5 pl-8 sm:grid-cols-[9rem_1fr] sm:gap-10 sm:pl-0"
          >
            <span className="text-sm text-muted-foreground tabular-nums sm:pt-0.5 sm:text-right sm:pr-2">{item.date}</span>
            <span
              aria-hidden
              className="absolute top-[1.65rem] left-0 size-3 rounded-full bg-background ring-2 ring-border transition-colors group-first:ring-brand group-hover:ring-brand sm:left-[9rem]"
            />
            <div className="flex flex-col gap-1 sm:pl-6">
              <h3 className="text-lg font-semibold tracking-[-0.02em]">{item.title}</h3>
              <p className="text-pretty text-muted-foreground">{item.body}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}
