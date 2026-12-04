import { motion } from "motion/react"
import type { IconType } from "react-icons"
import {
  SiAnthropic,
  SiDocker,
  SiFastapi,
  SiFastify,
  SiGit,
  SiJellyfin,
  SiLinux,
  SiNextdotjs,
  SiNodedotjs,
  SiOllama,
  SiOpenjdk,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRust,
  SiSass,
  SiShadcnui,
  SiTailwindcss,
  SiTauri,
  SiTypescript,
  SiVite,
} from "react-icons/si"
import LogoLoop from "@/components/reactbits/LogoLoop"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Section } from "./section"

type Tool = { name: string; icon: IconType }

const groups: { label: string; tools: Tool[] }[] = [
  {
    label: "Languages",
    tools: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "Python", icon: SiPython },
      { name: "Rust", icon: SiRust },
      { name: "Java", icon: SiOpenjdk },
      { name: "SCSS", icon: SiSass },
    ],
  },
  {
    label: "Frontend",
    tools: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "shadcn/ui", icon: SiShadcnui },
      { name: "Vite", icon: SiVite },
      { name: "Tauri", icon: SiTauri },
    ],
  },
  {
    label: "Backend & data",
    tools: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Fastify", icon: SiFastify },
      { name: "FastAPI", icon: SiFastapi },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
    ],
  },
  {
    label: "Tools & AI",
    tools: [
      { name: "Claude", icon: SiAnthropic },
      { name: "Ollama", icon: SiOllama },
      { name: "Docker", icon: SiDocker },
      { name: "Git", icon: SiGit },
      { name: "Linux", icon: SiLinux },
      { name: "Jellyfin", icon: SiJellyfin },
    ],
  },
]

const allTools = groups.flatMap((g) => g.tools)

export function Stack() {
  return (
    <Section id="stack" index="04" label="Stack" title="The tools I reach for.">
      <div className="grid gap-px overflow-hidden rounded-2xl bg-border ring-1 ring-border sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g, gi) => (
          <motion.div
            key={g.label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: gi * 0.08 }}
            className="flex flex-col gap-5 bg-background p-6"
          >
            <h3 className="text-xs tracking-[0.2em] text-muted-foreground uppercase">{g.label}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.tools.map(({ name, icon: Icon }) => (
                <li key={name}>
                  <Tooltip>
                    <TooltipTrigger
                      render={<span tabIndex={0} />}
                      className="flex size-11 items-center justify-center rounded-lg bg-card text-muted-foreground ring-1 ring-border transition-[color,transform,box-shadow] duration-300 outline-none hover:-translate-y-0.5 hover:text-foreground hover:ring-foreground/20 focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <Icon aria-hidden className="size-5" />
                      <span className="sr-only">{name}</span>
                    </TooltipTrigger>
                    <TooltipContent>{name}</TooltipContent>
                  </Tooltip>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 text-muted-foreground/60">
        <LogoLoop
          logos={allTools.map(({ name, icon: Icon }) => ({ node: <Icon />, title: name, ariaLabel: name }))}
          speed={40}
          logoHeight={22}
          gap={56}
          fadeOut
          fadeOutColor="var(--background)"
          pauseOnHover
          scaleOnHover
          ariaLabel="Technologies I use"
        />
      </div>
    </Section>
  )
}
