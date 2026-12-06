import { motion } from "motion/react"
import { timeline, tools } from "@/data/site"
import { reveal, Section } from "./section"

export function About() {
  return (
    <Section id="about" label="About">
      <div className="flex flex-col gap-16">
        <motion.div {...reveal} className="flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-pretty text-muted-foreground">
          <p>
            <span className="text-foreground">I started by theming the media server I used every day.</span> JellySkin
            grew into a theme people run on servers around the world, and that pulled me into building Blink, a full
            desktop client in Tauri and React.
          </p>
          <p>
            Since then I&apos;ve drifted toward the parts of software most people don&apos;t see: ledgers that can&apos;t
            lose a cent, trading engines that hold up under 200 players at once, and hackathon builds that still work on
            Monday. I care about calm interfaces and about getting the details right.
          </p>
          <p>
            I&apos;m studying Information and Communication Technology at PDEU, where I&apos;m Technical Head of the
            Google Developer Group and GeeksforGeeks chapters and Tech &amp; IT Head of Bulls and Bears. I like teaching
            what I learn: so far that&apos;s been workshops on AWS, GCP, the MERN stack and Docker.
          </p>
        </motion.div>

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-10">
          <motion.div {...reveal}>
            <h3 className="mb-4 text-sm text-muted-foreground">Timeline</h3>
            <dl className="flex flex-col">
              {timeline.map((t) => (
                <div key={t.title} className="grid grid-cols-[5.5rem_1fr] gap-4 border-t py-3.5 last:border-b">
                  <dt className="text-sm text-muted-foreground tabular-nums">{t.date}</dt>
                  <dd className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium">{t.title}</span>
                    <span className="text-sm text-pretty text-muted-foreground">{t.body}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div {...reveal}>
            <h3 className="mb-4 text-sm text-muted-foreground">Tools</h3>
            <dl className="flex flex-col">
              {tools.map((t) => (
                <div key={t.group} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t py-3.5 last:border-b">
                  <dt className="text-sm text-muted-foreground">{t.group}</dt>
                  <dd className="text-sm">{t.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}
