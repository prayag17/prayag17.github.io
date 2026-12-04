import { useCallback, useState } from "react"
import { MotionConfig } from "motion/react"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Contact } from "@/components/site/contact"
import { Hackathons } from "@/components/site/hackathons"
import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Journey } from "@/components/site/journey"
import { Loader } from "@/components/site/loader"
import { NavDock } from "@/components/site/nav-dock"
import { Projects } from "@/components/site/projects"
import { Stack } from "@/components/site/stack"
import { Stats } from "@/components/site/stats"

type Phase = "loading" | "revealing" | "done"

export function App() {
  const [phase, setPhase] = useState<Phase>("loading")
  const reveal = useCallback(() => setPhase("revealing"), [])
  const done = useCallback(() => setPhase("done"), [])
  const revealed = phase !== "loading"

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delay={150}>
        {phase !== "done" && <Loader onReveal={reveal} onDone={done} />}
        <Header revealed={revealed} settled={phase === "done"} />

        <main>
          <Hero ready={revealed} />
          {revealed && (
            <>
              <Stats />
              <Projects />
              <Hackathons />
              <Journey />
              <Stack />
              <Contact />
              <NavDock />
            </>
          )}
        </main>
      </TooltipProvider>
    </MotionConfig>
  )
}

export default App
