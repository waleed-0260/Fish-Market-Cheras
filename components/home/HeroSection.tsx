"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { PlaceholderImage } from "@/components/ui/placeholder-image"
import { whatsappReservationLink } from "@/lib/data/info"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-navy pt-16">
      <PlaceholderImage
        variant="dark"
        className="absolute inset-0 h-full w-full"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,168,76,0.18), transparent 60%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/60 to-navy" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center"
      >
        <h1 className="font-heading text-4xl font-semibold text-pearl sm:text-5xl md:text-6xl">
          鱼市场餐厅
          <span className="mt-2 block text-2xl font-medium text-gold-light sm:text-3xl">
            Fine Dining. Fresh From the Tank.
          </span>
        </h1>
        <p className="max-w-xl text-base text-pearl/80 sm:text-lg">
          Pork-Free · Authentic Cantonese · Kampung Cheras Baru, KL
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            className="bg-gold text-charcoal hover:bg-gold-light"
            nativeButton={false}
            render={<a href={whatsappReservationLink} target="_blank" rel="noopener noreferrer" />}
          >
            Reserve a Table
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-pearl/40 text-pearl hover:bg-pearl/10"
            nativeButton={false}
            render={<Link href="/menu" />}
          >
            View Menu
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
