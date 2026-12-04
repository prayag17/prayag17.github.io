import { useCallback, useState } from "react"
import { MotionConfig } from "motion/react"
import { TooltipProvider } from "@/components/ui/tooltip"
import { About } from "@/components/site/about"
import { Contact } from "@/components/site/contact"
import { Hackathons } from "@/components/site/hackathons"
import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Loader } from "@/components/site/loader"
import { Projects } from "@/components/site/projects"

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
              <Projects />
              <Hackathons />
              <About />
              <Contact />
            </>
          )}
        </main>
      </TooltipProvider>
    </MotionConfig>
  )
}

export default App
