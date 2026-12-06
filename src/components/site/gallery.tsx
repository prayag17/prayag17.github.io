import { useState } from "react"
import { motion } from "motion/react"
import { ExpandIcon } from "lucide-react"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import type { Shot } from "@/data/site"
import { cn } from "@/lib/utils"

/**
 * A project's screenshots: a large cover, a strip of thumbnails, and a
 * full-size carousel in a dialog that opens on whichever image was clicked.
 */
export function Gallery({
  title,
  shots,
  coverClassName,
}: {
  title: string
  shots: Shot[]
  /** Overrides for the cover image, e.g. a shorter crop for a small card. */
  coverClassName?: string
}) {
  const [open, setOpen] = useState(false)
  const [start, setStart] = useState(0)
  const show = (i: number) => {
    setStart(i)
    setOpen(true)
  }
  const [cover, ...rest] = shots

  return (
    <>
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => show(0)}
          className="group relative block overflow-hidden rounded-xl bg-card ring-1 ring-border outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          aria-label={`View ${title} screenshots`}
        >
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            decoding="async"
            className={cn(
              "aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]",
              coverClassName,
            )}
          />
          <span className="absolute right-3 bottom-3 flex size-8 items-center justify-center rounded-md bg-background/70 text-foreground opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
            <ExpandIcon className="size-4" />
          </span>
        </button>

        {rest.length > 0 && (
          <div className="grid grid-cols-4 gap-3">
            {rest.slice(0, 4).map((s, i) => (
              <motion.button
                key={s.src}
                type="button"
                onClick={() => show(i + 1)}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-lg bg-card ring-1 ring-border outline-none transition-[box-shadow,opacity] hover:ring-foreground/25 focus-visible:ring-3 focus-visible:ring-ring/50"
                aria-label={`View screenshot: ${s.alt}`}
              >
                <img src={s.src} alt="" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
              </motion.button>
            ))}
          </div>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[min(92vw,72rem)] gap-0 p-3 sm:max-w-[min(92vw,72rem)] sm:p-4">
          <DialogTitle className="sr-only">{title} screenshots</DialogTitle>
          <DialogDescription className="sr-only">Use the arrows or swipe to move between screenshots.</DialogDescription>
          <Carousel key={start} opts={{ startIndex: start, loop: shots.length > 1 }} className="w-full">
            <CarouselContent>
              {shots.map((s) => (
                <CarouselItem key={s.src}>
                  <figure className="flex flex-col gap-3">
                    <img src={s.src} alt={s.alt} className="max-h-[78vh] w-full rounded-lg object-contain" />
                    <figcaption className="px-1 pb-1 text-sm text-muted-foreground">{s.alt}</figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
            {shots.length > 1 && (
              <>
                <CarouselPrevious className="top-[45%] left-3" />
                <CarouselNext className="top-[45%] right-3" />
              </>
            )}
          </Carousel>
        </DialogContent>
      </Dialog>
    </>
  )
}
