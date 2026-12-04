import { motion } from "motion/react"
import { ArrowUpRightIcon, StarIcon } from "lucide-react"
import { SiGithub } from "react-icons/si"
import { Button } from "@/components/ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Separator } from "@/components/ui/separator"
import { projects, type Project } from "@/data/site"
import { reveal, Section } from "./section"

const stars = (n?: number) => (n ? (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)) : null)

function Featured({ project }: { project: Project }) {
  return (
    <motion.article {...reveal} className="flex flex-col gap-8">
      <BlinkWindow />
      <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="flex flex-col gap-3">
          <div className="flex items-baseline gap-3">
            <h3 className="text-3xl font-medium tracking-[-0.03em]">{project.name}</h3>
            <span className="text-sm text-muted-foreground">{project.blurb}</span>
          </div>
          <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground">{project.description}</p>
          <p className="text-sm text-muted-foreground">
            {project.tags.join(" · ")}
            {project.stars && (
              <>
                {"  ·  "}
                <StarIcon className="mb-0.5 inline size-3.5 fill-brand text-brand" /> {stars(project.stars)}
              </>
            )}
          </p>
        </div>
        <Button variant="outline" nativeButton={false} render={<a href={project.repo} target="_blank" rel="noreferrer" />}>
          <SiGithub data-icon="inline-start" />
          Source
        </Button>
      </div>
    </motion.article>
  )
}

/** A quiet, abstract player window: poster shelf, a scrubber, mist behind. */
function BlinkWindow() {
  return (
    <div aria-hidden className="relative aspect-[16/8] overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <div className="dither-dots absolute inset-0 text-brand/[0.13] [mask-image:radial-gradient(80%_70%_at_70%_20%,#000,transparent)]" />
      <div className="absolute inset-x-0 top-0 flex items-center gap-1.5 px-4 py-3">
        <span className="size-2.5 rounded-full bg-muted" />
        <span className="size-2.5 rounded-full bg-muted" />
        <span className="size-2.5 rounded-full bg-muted" />
      </div>
      <div className="absolute top-[22%] left-[6%] flex w-[44%] flex-col gap-2">
        <div className="h-2.5 w-2/3 rounded-full bg-foreground/80" />
        <div className="h-2 w-full rounded-full bg-muted" />
        <div className="h-2 w-4/5 rounded-full bg-muted" />
      </div>
      <div className="absolute inset-x-[6%] bottom-[10%] flex flex-col gap-4">
        <div className="flex gap-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              className="aspect-[2/3] flex-1 rounded-md bg-gradient-to-b from-accent to-secondary ring-1 ring-border"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-muted">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[var(--mist-1)] to-[var(--mist-3)]"
            initial={{ width: "4%" }}
            whileInView={{ width: "58%" }}
            viewport={{ once: true }}
            transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          />
        </div>
      </div>
    </div>
  )
}

function Row({ project, index }: { project: Project; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <HoverCard>
        <HoverCardTrigger
          delay={250}
          render={<a href={project.live ?? project.repo} target="_blank" rel="noreferrer" />}
          className="group -mx-3 grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 rounded-lg px-3 py-5 outline-none transition-colors hover:bg-accent/40 focus-visible:ring-3 focus-visible:ring-ring/50 sm:grid-cols-[10rem_1fr_auto]"
        >
          <span className="font-medium">{project.name}</span>
          <span className="col-span-2 row-start-2 text-sm text-pretty text-muted-foreground sm:col-span-1 sm:row-start-auto sm:text-base">
            {project.blurb}
          </span>
          <span className="col-start-2 row-start-1 flex items-center gap-3 text-sm text-muted-foreground tabular-nums sm:col-start-auto sm:row-start-auto">
            {stars(project.stars) && (
              <span className="flex items-center gap-1">
                <StarIcon className="size-3.5 fill-brand text-brand" />
                {stars(project.stars)}
              </span>
            )}
            {project.year}
            <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
          </span>
        </HoverCardTrigger>
        <HoverCardContent side="top" align="start" className="w-80">
          <div className="flex flex-col gap-2">
            <p className="text-sm leading-relaxed text-pretty">{project.description}</p>
            <p className="text-xs text-muted-foreground">{project.tags.join(" · ")}</p>
          </div>
        </HoverCardContent>
      </HoverCard>
      <Separator />
    </motion.li>
  )
}

export function Projects() {
  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  return (
    <Section id="work" label="Selected work" aside="2020 — now">
      <div className="flex flex-col gap-16">
        {featured && <Featured project={featured} />}
        <div className="flex flex-col gap-2">
          <h3 className="text-sm text-muted-foreground">More projects</h3>
          <ul className="flex flex-col">
            <Separator />
            {rest.map((p, i) => (
              <Row key={p.name} project={p} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
