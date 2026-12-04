import { motion } from "motion/react"
import { ArrowDownIcon } from "lucide-react"
import { SiGithub } from "react-icons/si"
import BlurText from "@/components/reactbits/BlurText"
import CountUp from "@/components/reactbits/CountUp"
import Dither from "@/components/reactbits/Dither"
import Magnet from "@/components/reactbits/Magnet"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { profile } from "@/data/site"
import { MIST_PALETTE } from "./mist"
import { PhotoFrame } from "./photo-frame"


const rise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero({ ready }: { ready: boolean }) {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* Fog: a slow dithered wave rising from the bottom, drawn over the portrait's lower half. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[30%] md:h-[58%] [mask-image:linear-gradient(to_top,transparent,#000_22%,#000_45%,transparent)]">
        <Dither
          ditherMode="bayer"
          palette={MIST_PALETTE}
          pixelSize={3}
          waveSpeed={0.035}
          waveFrequency={2.2}
          waveAmplitude={0.34}
          enableMouseInteraction={false}
          intro={false}
        />
      </div>

      <div className="relative mx-auto grid min-h-svh max-w-6xl grid-cols-1 gap-x-10 px-6 pt-28 sm:px-10 md:min-h-[min(100svh,60rem)] md:grid-cols-12">
        {ready && (
          <>
            <div className="relative z-20 flex flex-col gap-8 pb-16 md:col-span-7 md:self-center md:pb-0">
              <motion.p {...rise(0.15)} className="text-sm text-muted-foreground">
                Prayag — student developer, writing open source since 2019
              </motion.p>

              <h1 className="sr-only">
                Prayag builds media apps, developer tools and the occasional payments ledger.
              </h1>
              <div aria-hidden className="text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.08] font-medium tracking-[-0.03em] text-pretty">
                <BlurText text="I build media apps, developer tools" delay={60} trigger="load" direction="bottom" distance={20} />
                <BlurText
                  text="and the occasional payments ledger."
                  delay={60}
                  trigger="load"
                  direction="bottom"
                  distance={20}
                  className="text-muted-foreground"
                />
              </div>

              <motion.p {...rise(0.8)} className="max-w-lg leading-relaxed text-pretty text-muted-foreground">
                Best known for{" "}
                <a href="https://github.com/prayag17/Blink" className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-brand">
                  Blink
                </a>{" "}
                and{" "}
                <a href="https://github.com/prayag17/JellySkin" className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-brand">
                  JellySkin
                </a>
                , two corners of the Jellyfin world. These days I&apos;m into agent tooling and getting the boring parts of
                systems exactly right.
              </motion.p>

              <motion.div {...rise(1)} className="flex flex-wrap items-center gap-2">
                <Magnet padding={50} magnetStrength={4}>
                  <Button size="lg" nativeButton={false} render={<a href="#work" />} className="h-11 px-5">
                    Selected work
                    <ArrowDownIcon data-icon="inline-end" />
                  </Button>
                </Magnet>
                <Button size="lg" variant="ghost" nativeButton={false} render={<a href={profile.github} target="_blank" rel="noreferrer" />} className="h-11 px-4">
                  <SiGithub data-icon="inline-start" />
                  @{profile.githubHandle}
                </Button>
              </motion.div>

              <motion.dl {...rise(1.2)} className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <div className="flex items-baseline gap-1.5">
                  <dd className="font-medium text-foreground tabular-nums">
                    <CountUp to={2500} separator="," duration={2} trigger="load" delay={1.2} />+
                  </dd>
                  <dt className="text-muted-foreground">stars on GitHub</dt>
                </div>
                <Separator orientation="vertical" className="h-4" />
                <div className="flex items-baseline gap-1.5">
                  <dd className="font-medium text-foreground">20+</dd>
                  <dt className="text-muted-foreground">public projects</dt>
                </div>
                <Separator orientation="vertical" className="hidden h-4 sm:block" />
                <div className="flex items-baseline gap-1.5">
                  <dt className="text-muted-foreground">Now:</dt>
                  <dd className="font-medium text-foreground">TierwiseAgents</dd>
                </div>
              </motion.dl>
            </div>

            <div className="relative z-0 self-end md:col-span-5">
              <PhotoFrame />
            </div>
          </>
        )}
      </div>
    </section>
  )
}
