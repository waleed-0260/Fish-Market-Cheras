"use client"

import { motion } from "framer-motion"
import { DishCard } from "@/components/menu/DishCard"
import { menuCategories } from "@/lib/data/menu"

const signatureIds = [
  "sashimi-lobster",
  "hunan-tiger-prawns",
  "fish-head-curry",
  "grilled-stingray",
  "salted-egg-crab",
  "birds-nest-soup",
]

const allItems = menuCategories.flatMap((c) => c.items)
const signatureDishes = signatureIds
  .map((id) => allItems.find((item) => item.id === id))
  .filter((item): item is NonNullable<typeof item> => Boolean(item))

export function SignatureDishesCarousel() {
  return (
    <motion.div
      className="mt-10 flex cursor-grab gap-6 overflow-x-auto pb-4 active:cursor-grabbing"
      drag="x"
      dragConstraints={{ left: -1200, right: 0 }}
    >
      {signatureDishes.map((item) => (
        <div key={item.id} className="w-72 shrink-0">
          <DishCard item={item} />
        </div>
      ))}
    </motion.div>
  )
}
