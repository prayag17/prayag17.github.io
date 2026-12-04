import { motion } from "motion/react"
import { ArrowUpIcon, MailIcon } from "lucide-react"
import { FaLinkedin } from "react-icons/fa6"
import { SiGithub, SiX } from "react-icons/si"
import ClickSpark from "@/components/reactbits/ClickSpark"
import Dither from "@/components/reactbits/Dither"
import Magnet from "@/components/reactbits/Magnet"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { profile } from "@/data/site"
import { DitherFade } from "./dither-fade"
import { Logo } from "./logo"
import { reveal } from "./section"

const links = [
  { label: "GitHub", href: profile.github, icon: SiGithub },
  profile.email && { label: "Email", href: `mailto:${profile.email}`, icon: MailIcon },
  profile.linkedin && { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedin },
  profile.x && { label: "X", href: profile.x, icon: SiX },
].filter(Boolean) as { label: string; href: string; icon: React.ComponentType }[]

export function Contact() {
  return (
    <section id="contact" className="relative isolate mt-12 overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(90%_80%_at_50%_100%,#000_25%,transparent_75%)]">
        <Dither
          ditherMode="bayer"
          palette={["#0a0a09", "#151413", "#201f1d", "#2d2b28"]}
          pixelSize={2}
          waveSpeed={0.02}
          waveFrequency={2}
          waveAmplitude={0.3}
          mouseEffect="ripple"
          intro={false}
        />
      </div>
      <DitherFade direction="up" cell={6} className="absolute inset-x-0 top-0 -z-10 h-40" />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 pt-32 pb-16 text-center sm:px-10 sm:pt-40">
        <motion.div {...reveal} className="flex flex-col items-center gap-6">
          <span className="text-xs tracking-[0.22em] text-muted-foreground uppercase">
            <span className="text-brand">05</span>&nbsp;&nbsp;Contact
          </span>
          <h2 className="max-w-3xl text-[clamp(2.4rem,6vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">
            Have an idea worth building? Let&apos;s talk.
          </h2>
          <p className="max-w-lg text-pretty text-muted-foreground">
            I&apos;m always up for interesting projects, internships and open-source collaborations.
          </p>
        </motion.div>

        <motion.div {...reveal} className="flex flex-wrap items-center justify-center gap-3">
          <ClickSpark sparkColor="#e9c48a" sparkCount={10} sparkRadius={28}>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {links.map(({ label, href, icon: Icon }, i) => (
                <Magnet key={label} padding={40} magnetStrength={5}>
                  <Button
                    size="lg"
                    variant={i === 0 ? "default" : "outline"}
                    nativeButton={false}
                    render={<a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" />}
                    className="h-11 px-5"
                  >
                    <Icon data-icon="inline-start" />
                    {label}
                  </Button>
                </Magnet>
              ))}
            </div>
          </ClickSpark>
        </motion.div>

        <div className="mt-24 flex w-full flex-col gap-8">
          <Separator />
          <footer className="flex flex-col items-center justify-between gap-6 pb-24 text-sm text-muted-foreground sm:flex-row">
            <div className="w-24 text-foreground">
              <Logo draw={false} />
            </div>
            <p>© {new Date().getFullYear()} Prayag. Designed and built by hand.</p>
            <Button variant="ghost" size="sm" nativeButton={false} render={<a href="#top" />}>
              Back to top
              <ArrowUpIcon data-icon="inline-end" />
            </Button>
          </footer>
        </div>
      </div>
    </section>
  )
}
