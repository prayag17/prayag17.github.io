import { motion } from "motion/react"
import { ArrowUpRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { hackathons } from "@/data/site"
import { Gallery } from "./gallery"
import { Section } from "./section"

export function Hackathons() {
  return (
    <Section id="hackathons" label="Hackathons" aside="Built against the clock in 2026">
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-0">
        {hackathons.map((h, i) => (
          <motion.li
            key={h.event}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0"
          >
            <p className="text-sm text-brand">
              {h.event} ’{h.year.slice(2)}
            </p>
            <h3 className="text-xl font-medium tracking-[-0.02em]">{h.title}</h3>
            <p className="flex-1 text-sm leading-relaxed text-pretty text-muted-foreground">{h.description}</p>
            {h.shot && <Gallery title={h.title} shots={[h.shot]} coverClassName="aspect-[2/1] object-center opacity-85" />}
            <p className="text-xs text-muted-foreground">{h.tags.join(" · ")}</p>
            <Button
              variant="link"
              size="sm"
              nativeButton={false}
              render={<a href={h.repo} target="_blank" rel="noreferrer" />}
              className="self-start px-0"
            >
              Repository
              <ArrowUpRightIcon data-icon="inline-end" />
            </Button>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}
