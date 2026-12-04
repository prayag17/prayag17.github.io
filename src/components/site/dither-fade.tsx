import { cn } from "@/lib/utils"

const LEVELS = ["", "dither-2", "dither-4", "dither-6", "dither-8", "dither-10", "dither-12", "dither-14", "full"] as const

/**
 * A stepped, ordered-dither fade to the page background.
 * Place it absolutely inside a relative parent.
 */
export function DitherFade({
  direction = "down",
  cell = 4,
  className,
}: {
  direction?: "down" | "up"
  /** Size in px of one dither tile (4 cells). Larger reads chunkier. */
  cell?: number
  className?: string
}) {
  const bands = direction === "down" ? LEVELS : [...LEVELS].reverse()
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none flex flex-col", className)}
      style={{ ["--dither-cell" as string]: `${cell}px` }}
    >
      {bands.map((level, i) => (
        <div key={i} className={cn("flex-1", level && "bg-background", level !== "full" && level)} />
      ))}
    </div>
  )
}
