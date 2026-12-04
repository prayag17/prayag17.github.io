import { motion } from "motion/react"
import { profile } from "@/data/site"

/**
 * A tall arched window for an upper-body portrait. It sits on the bottom edge
 * of the hero, and the fog layer in the hero covers its lower third, so a
 * half-length photo reads as standing in mist rather than cropped.
 */
export function PhotoFrame() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[24rem] [mask-image:linear-gradient(to_bottom,#000_55%,transparent_96%)] md:ml-auto"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-card ring-1 ring-border ring-inset md:aspect-[3/4]">
        {/* Soft teal glow behind the subject. */}
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_30%,color-mix(in_oklch,var(--brand)_22%,transparent),transparent)]" />

        {profile.photo ? (
          <img
            src={profile.photo}
            alt="Portrait of Prayag"
            className="absolute inset-0 size-full object-cover object-top"
          />
        ) : (
          <>
            <div className="dither-dots absolute inset-0 text-brand/15 [mask-image:radial-gradient(60%_50%_at_50%_35%,#000,transparent)]" />
            <figcaption className="absolute inset-x-0 top-[30%] text-center text-xs text-muted-foreground">
              your portrait here
              <br />
              <span className="text-muted-foreground/60">upper body · 3:4</span>
            </figcaption>
          </>
        )}
      </div>
    </motion.figure>
  )
}
