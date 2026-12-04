import { useState } from "react"
import { motion } from "motion/react"
import { SiGithub } from "react-icons/si"
import { Button } from "@/components/ui/button"
import { profile } from "@/data/site"
import { Logo } from "./logo"

export function Header({ revealed, settled }: { revealed: boolean; settled: boolean }) {
  // Re-key the logo on hover so the signature writes itself again.
  const [take, setTake] = useState(0)

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-10">
        <a
          href="#top"
          aria-label="Prayag, back to top"
          className="rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          onMouseEnter={() => settled && setTake((t) => t + 1)}
        >
          {/* The loader flies its signature into this slot, then this one takes over. */}
          <div id="header-logo" className="w-24 text-foreground sm:w-28" style={{ opacity: settled ? 1 : 0 }}>
            <Logo key={take} draw={take > 0} glyphDuration={0.5} stagger={0.1} />
          </div>
        </a>

        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
          transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
        >
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<a href={profile.github} target="_blank" rel="noreferrer" />}
            className="backdrop-blur-md"
          >
            <SiGithub data-icon="inline-start" />
            {profile.githubHandle}
          </Button>
        </motion.div>
      </div>
    </header>
  )
}
