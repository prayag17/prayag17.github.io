import { motion } from "motion/react"
import { ArrowUpRightIcon, StarIcon } from "lucide-react"
import { SiGithub } from "react-icons/si"
import SpotlightCard from "@/components/reactbits/SpotlightCard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { projects, type Project } from "@/data/site"
import { cn } from "@/lib/utils"
import { Section } from "./section"

function Stars({ count }: { count?: number }) {
  if (!count) return null
  return (
    <Badge variant="secondary" className="gap-1 tabular-nums">
      <StarIcon className="fill-brand text-brand" />
      {count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count}
    </Badge>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const featured = project.size === "featured"
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={cn("h-full lg:col-span-2", featured && "md:col-span-2 lg:col-span-6", project.size === "wide" && "lg:col-span-3")}
    >
      <SpotlightCard
        theme="dark"
        spotlightColor="rgba(240, 205, 150, 0.16)"
        intensity={0.9}
        grain={0.25}
        className="h-full rounded-2xl! p-0!"
        style={{ ["--spotlight-card-surface" as string]: "var(--card)" }}
      >
        <Card className={cn("h-full bg-transparent ring-0 [--card-spacing:--spacing(6)]", featured && "lg:grid lg:grid-cols-[1.1fr_0.9fr]")}>
          <div className="flex flex-col gap-(--card-spacing)">
            <CardHeader>
              <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase">{project.blurb}</span>
              <CardTitle className={cn("font-semibold tracking-[-0.03em]", featured ? "text-4xl sm:text-5xl" : "text-2xl")}>
                {project.name}
              </CardTitle>
              <CardAction>
                <Stars count={project.stars} />
              </CardAction>
            </CardHeader>
            <CardContent className="flex-1">
              <CardDescription className={cn("leading-relaxed text-pretty", featured && "max-w-xl text-base")}>
                {project.description}
              </CardDescription>
            </CardContent>
            <CardFooter className="flex flex-wrap items-center justify-between gap-3 bg-transparent">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <Badge key={t} variant="outline">
                    {t}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {project.live && (
                  <Button variant="ghost" size="sm" nativeButton={false} render={<a href={project.live} target="_blank" rel="noreferrer" />}>
                    Live
                    <ArrowUpRightIcon data-icon="inline-end" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`${project.name} on GitHub`}
                  nativeButton={false}
                  render={<a href={project.repo} target="_blank" rel="noreferrer" />}
                >
                  <SiGithub />
                </Button>
              </div>
            </CardFooter>
          </div>

          {featured && <BlinkVisual />}
        </Card>
      </SpotlightCard>
    </motion.div>
  )
}

/** An abstract, dithered "player window" for the featured project. */
function BlinkVisual() {
  return (
    <div aria-hidden className="relative mx-(--card-spacing) mt-2 hidden min-h-64 overflow-hidden rounded-xl bg-background ring-1 ring-border lg:mx-0 lg:mr-(--card-spacing) lg:mb-(--card-spacing) lg:block">
      <div className="flex items-center gap-1.5 border-b px-3 py-2.5">
        <span className="size-2 rounded-full bg-muted" />
        <span className="size-2 rounded-full bg-muted" />
        <span className="size-2 rounded-full bg-muted" />
      </div>
      <div className="dither-dots absolute inset-x-0 top-9 bottom-0 text-foreground/15 [mask-image:linear-gradient(160deg,#000_10%,transparent_70%)]" />
      <div className="absolute inset-x-5 bottom-5 flex flex-col gap-3">
        <div className="flex gap-2">
          {[0.9, 0.7, 0.8, 0.6].map((o, i) => (
            <div key={i} className="aspect-[2/3] flex-1 rounded-md bg-muted ring-1 ring-border" style={{ opacity: o }} />
          ))}
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-muted">
          <motion.div
            className="h-full rounded-full bg-brand"
            initial={{ width: "8%" }}
            whileInView={{ width: "62%" }}
            viewport={{ once: true }}
            transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          />
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <Section
      id="work"
      index="01"
      label="Selected work"
      title="Things I've built, and people actually use."
      intro="Most of my open source started as something I wanted for myself. A few of them found an audience of thousands."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} />
        ))}
      </div>
    </Section>
  )
}
