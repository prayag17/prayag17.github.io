import { motion } from "motion/react"
import { ImageIcon } from "lucide-react"
import Dither from "@/components/reactbits/Dither"
import { Badge } from "@/components/ui/badge"
import { profile } from "@/data/site"
import { DitherFade } from "./dither-fade"

/**
 * An arched window for an upper-body portrait. The photo is anchored to the top
 * and dissolves into the page through a dithered bottom edge, so a half-length
 * shot reads as intentional instead of cropped.
 */
export function PhotoFrame() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ delay: 0.35, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[22rem]"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
        {/* The dither field sits behind the portrait and shows around it. */}
        <Dither
          className="absolute! inset-0"
          ditherMode="bayer"
          palette={["#161514", "#24221f", "#37342f", "#57524a"]}
          pixelSize={3}
          waveSpeed={0.03}
          waveFrequency={2.4}
          waveAmplitude={0.32}
          mouseRadius={0.4}
          mouseEffect="ripple"
          intro={false}
        />

        {profile.photo ? (
          <img
            src={profile.photo}
            alt="Portrait of Prayag"
            className="absolute inset-0 size-full object-cover object-top grayscale-[35%] transition-[filter] duration-700 hover:grayscale-0"
          />
        ) : (
          <div className="absolute inset-x-0 top-[38%] flex flex-col items-center gap-3 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-background/70 text-muted-foreground ring-1 ring-border backdrop-blur-md">
              <ImageIcon />
            </span>
            <Badge variant="outline" className="bg-background/70 backdrop-blur-md">
              Your photo · upper body · 4:5
            </Badge>
          </div>
        )}

        {/* A soft arch outline. */}
        <div className="pointer-events-none absolute inset-0 rounded-t-full ring-1 ring-foreground/10 ring-inset" />
        <DitherFade cell={6} className="absolute inset-x-0 bottom-0 h-2/5" />
      </div>
    </motion.figure>
  )
}
