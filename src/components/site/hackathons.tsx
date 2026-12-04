import { AnimatePresence, motion } from "motion/react"
import { useState } from "react"
import { ArrowUpRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { hackathons } from "@/data/site"
import { reveal, Section } from "./section"

export function Hackathons() {
  const [value, setValue] = useState(hackathons[0].event)

  return (
    <Section
      id="hackathons"
      index="02"
      label="Hackathons"
      title="Shipping under a deadline."
      intro="A problem statement, a team and a clock. Here's what came out of this year's events."
    >
      <motion.div {...reveal}>
        <Tabs value={value} onValueChange={(v) => setValue(String(v))} className="gap-6">
          <TabsList variant="line" className="flex-wrap">
            {hackathons.map((h) => (
              <TabsTrigger key={h.event} value={h.event}>
                {h.event}
                <span className="text-muted-foreground tabular-nums">’{h.year.slice(2)}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {hackathons.map((h) => (
            <TabsContent key={h.event} value={h.event}>
              <AnimatePresence mode="wait">
                {value === h.event && (
                  <motion.div
                    key={h.event}
                    initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Card className="[--card-spacing:--spacing(8)]">
                      <CardHeader>
                        <span className="text-xs tracking-[0.2em] text-brand uppercase">
                          {h.event} · {h.year}
                        </span>
                        <CardTitle className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{h.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="max-w-2xl text-base leading-relaxed text-pretty">{h.description}</CardDescription>
                      </CardContent>
                      <CardFooter className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {h.tags.map((t) => (
                            <Badge key={t} variant="outline">
                              {t}
                            </Badge>
                          ))}
                        </div>
                        <Button variant="outline" size="sm" nativeButton={false} render={<a href={h.repo} target="_blank" rel="noreferrer" />}>
                          View repository
                          <ArrowUpRightIcon data-icon="inline-end" />
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
            </TabsContent>
          ))}
        </Tabs>
      </motion.div>
    </Section>
  )
}
