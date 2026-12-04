import { motion } from "motion/react"
import { ArrowDownIcon } from "lucide-react"
import { SiGithub } from "react-icons/si"
import BlurText from "@/components/reactbits/BlurText"
import Dither from "@/components/reactbits/Dither"
import Magnet from "@/components/reactbits/Magnet"
import ShinyText from "@/components/reactbits/ShinyText"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { profile } from "@/data/site"
import { DitherFade } from "./dither-fade"
import { PhotoFrame } from "./photo-frame"

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero({ ready }: { ready: boolean }) {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* Background: a slow dithered wave, faded out toward the text. */}
      <div className="absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(120%_90%_at_85%_20%,#000_20%,transparent_75%)]">
        <Dither
          ditherMode="bayer"
          palette={["#0a0a09", "#151413", "#201f1d", "#2d2b28"]}
          pixelSize={2}
          waveSpeed={0.025}
          waveFrequency={2.6}
          waveAmplitude={0.28}
          mouseRadius={0.35}
          mouseEffect="erase"
          intro={false}
        />
      </div>
      <DitherFade cell={6} className="absolute inset-x-0 bottom-0 -z-10 h-48" />

      <div className="mx-auto grid min-h-svh max-w-6xl items-center gap-14 px-6 pt-32 pb-24 sm:px-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10 lg:pt-28">
        {ready && (
          <>
            <div className="flex flex-col items-start gap-8">
              <motion.div {...rise(0.1)}>
                <Badge variant="outline" className="gap-2 bg-background/60 backdrop-blur-md">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
                  </span>
                  {profile.role}
                </Badge>
              </motion.div>

              <h1 className="text-[clamp(2.5rem,5.4vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">
                <BlurText text="Hi, I'm Prayag." delay={90} animateBy="words" direction="bottom" trigger="load" className="text-muted-foreground" />
                <BlurText text="I build software people love to use." delay={70} animateBy="words" direction="bottom" trigger="load" />
              </h1>

              <motion.p {...rise(0.9)} className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
                I made{" "}
                <a href="https://github.com/prayag17/Blink" className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-brand">
                  Blink
                </a>
                , a desktop Jellyfin client, and{" "}
                <a href="https://github.com/prayag17/JellySkin" className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-brand">
                  JellySkin
                </a>
                , a theme running on Jellyfin servers around the world. Lately I&apos;m building AI agent tooling, payment
                systems and anything that deserves a careful, fast interface.
              </motion.p>

              <motion.div {...rise(1.1)} className="flex flex-wrap items-center gap-3">
                <Magnet padding={60} magnetStrength={4}>
                  <Button size="lg" nativeButton={false} render={<a href="#work" />} className="h-11 px-5">
                    <ShinyText text="See my work" color="var(--primary-foreground)" shineColor="#8a8173" speed={3} />
                    <ArrowDownIcon data-icon="inline-end" />
                  </Button>
                </Magnet>
                <Button
                  size="lg"
                  variant="ghost"
                  nativeButton={false}
                  render={<a href={profile.github} target="_blank" rel="noreferrer" />}
                  className="h-11 px-4"
                >
                  <SiGithub data-icon="inline-start" />
                  GitHub
                </Button>
              </motion.div>
            </div>

            <PhotoFrame />
          </>
        )}
      </div>
    </section>
  )
}
