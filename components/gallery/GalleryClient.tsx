"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { X } from "lucide-react"
import { PlaceholderImage } from "@/components/ui/placeholder-image"
import { cn } from "@/lib/utils"
import { galleryImages, type GalleryFilter, type GalleryImage } from "@/lib/data/gallery"

const filters: GalleryFilter[] = [
  "All",
  "Live Seafood & Tank",
  "Signature Dishes",
  "Private Dining",
  "Ambience",
]

export function GalleryClient() {
  const [filter, setFilter] = useState<GalleryFilter>("All")
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null)

  const visible =
    filter === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter)

  return (
    <div className="flex flex-col">
      <section className="bg-navy py-14 text-center text-pearl">
        <h1 className="font-heading text-4xl font-semibold sm:text-5xl">Gallery</h1>
        <p className="mt-3 text-pearl/70">
          A glimpse into our live seafood, dishes, and dining spaces.
        </p>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                filter === f
                  ? "border-gold bg-gold/15 text-gold-light"
                  : "border-border text-muted-foreground hover:text-charcoal"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {visible.map((img) => (
            <motion.button
              key={img.id}
              layout
              onClick={() => setLightbox(img)}
              whileHover={{ scale: 1.02 }}
              className="group relative block w-full overflow-hidden rounded-lg"
            >
              <PlaceholderImage
                variant="dark"
                className={cn("w-full", img.tall ? "h-80" : "h-48")}
              />
              <div className="absolute inset-0 flex items-end bg-gold/0 p-3 opacity-0 transition-all group-hover:bg-gold/20 group-hover:opacity-100">
                <span className="text-xs font-medium text-pearl">{img.name}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-xl bg-navy-deep"
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 z-10 rounded-full bg-black/40 p-1.5 text-pearl hover:bg-black/60"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
              <PlaceholderImage variant="dark" className="h-80 w-full" />
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold text-gold-light">
                  {lightbox.name}
                </h3>
                <p className="mt-2 text-sm text-pearl/70">{lightbox.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
