import { useState } from "react"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { SiGithub } from "react-icons/si"
import { Button } from "@/components/ui/button"
import { profile } from "@/data/site"
import { cn } from "@/lib/utils"
import { Logo } from "./logo"

const links = [
  { href: "#work", label: "Work" },
  { href: "#hackathons", label: "Hackathons" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

export function Header({ revealed, settled }: { revealed: boolean; settled: boolean }) {
  // Re-key the logo on hover so the signature writes itself again.
  const [take, setTake] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24))

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled && "border-border bg-background/70 backdrop-blur-xl",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4 sm:px-10">
        <a
          href="#top"
          aria-label="Prayag, back to top"
          className="rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          onMouseEnter={() => settled && setTake((t) => t + 1)}
        >
          {/* The loader flies its signature into this slot, then this one takes over. */}
          <div id="header-logo" className="w-20 text-primary sm:w-[5.5rem]" style={{ opacity: settled ? 1 : 0 }}>
            <Logo key={take} draw={take > 0} duration={1.6} weight={46} />
          </div>
        </a>

        <motion.nav
          aria-label="Sections"
          initial={{ opacity: 0, y: -6 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
          transition={{ delay: 0.7, duration: 0.6, ease: "easeOut" }}
          className="flex items-center gap-1"
        >
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Button variant="ghost" size="sm" nativeButton={false} render={<a href={l.href} />} className="text-muted-foreground">
                  {l.label}
                </Button>
              </li>
            ))}
          </ul>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="GitHub"
            nativeButton={false}
            render={<a href={profile.github} target="_blank" rel="noreferrer" />}
          >
            <SiGithub />
          </Button>
        </motion.nav>
      </div>
    </header>
  )
}
