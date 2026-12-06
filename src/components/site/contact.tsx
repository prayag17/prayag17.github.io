import { useRef } from "react"
import { useInView } from "motion/react"
import { ArrowUpIcon, ArrowUpRightIcon, MailIcon } from "lucide-react"
import { FaLinkedin } from "react-icons/fa6"
import { SiGithub, SiX } from "react-icons/si"
import ClickSpark from "@/components/reactbits/ClickSpark"
import Dither from "@/components/reactbits/Dither"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { profile } from "@/data/site"
import { MIST_PALETTE } from "./mist"
import { Logo } from "./logo"

const links = [
  { label: "GitHub", href: profile.github, icon: SiGithub },
  profile.email && { label: "Email", href: `mailto:${profile.email}`, icon: MailIcon },
  profile.linkedin && { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedin },
  profile.x && { label: "X", href: profile.x, icon: SiX },
].filter(Boolean) as { label: string; href: string; icon: React.ComponentType }[]

export function Contact() {
  const signRef = useRef<HTMLDivElement>(null)
  const inView = useInView(signRef, { once: true, margin: "-15% 0px" })

  return (
    <section id="contact" className="relative isolate mt-10 overflow-hidden">
      {/* The fog returns at the bottom of the page. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] [mask-image:linear-gradient(to_top,#000_30%,transparent)]">
        <Dither
          ditherMode="bayer"
          palette={MIST_PALETTE}
          pixelSize={3}
          waveSpeed={0.03}
          waveFrequency={2}
          waveAmplitude={0.32}
          enableMouseInteraction={false}
          intro={false}
        />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col px-6 pt-20 sm:px-10 md:pt-28">
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <h2 className="text-sm font-medium md:col-span-3">Contact</h2>
          <div className="flex flex-col gap-6 md:col-span-9">
            <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              <span className="text-foreground">Say hello.</span> I&apos;m open to internships, interesting problems
              and open-source collaborations.
            </p>
            <ClickSpark sparkColor={["#a8decf", "#65d2d2", "#5db2cc"]} sparkCount={9} sparkRadius={26}>
              <ul className="flex flex-wrap gap-2">
                {links.map(({ label, href, icon: Icon }, i) => (
                  <li key={label}>
                    <Button
                      variant={i === 0 ? "default" : "outline"}
                      size="lg"
                      nativeButton={false}
                      render={<a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" />}
                      className="h-11 px-5"
                    >
                      <Icon data-icon="inline-start" />
                      {label}
                      <ArrowUpRightIcon data-icon="inline-end" />
                    </Button>
                  </li>
                ))}
              </ul>
            </ClickSpark>
          </div>
        </div>

        {/* The sign-off: the signature writes itself, large, when you reach it. */}
        <div ref={signRef} className="mx-auto mt-24 w-full max-w-3xl text-primary md:mt-32">
          {inView && <Logo draw duration={2.6} weight={52} />}
          {!inView && <div className="aspect-[3044/1198]" />}
        </div>

        <Separator className="mt-16" />
        <footer className="flex flex-col items-start justify-between gap-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Prayag</p>
          <p>Built with React, shadcn/ui and React Bits.</p>
          <Button variant="ghost" size="sm" nativeButton={false} render={<a href="#top" />}>
            Back to top
            <ArrowUpIcon data-icon="inline-end" />
          </Button>
        </footer>
      </div>
    </section>
  )
}
