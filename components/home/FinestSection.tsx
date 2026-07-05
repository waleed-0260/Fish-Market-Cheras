"use client"

import { motion } from "framer-motion"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { PlaceholderImage } from "@/components/ui/placeholder-image"
import { finestDishes } from "@/lib/data/menu"
import { useCartStore } from "@/lib/store/cartStore"

export function FinestSection() {
  const addItem = useCartStore((s) => s.addItem)

  return (
    <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
      {finestDishes.map((dish, i) => (
        <motion.div
          key={dish.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.15 }}
          className="flex flex-col overflow-hidden rounded-xl border border-gold/30"
        >
          <PlaceholderImage variant="dark" className="h-64 w-full" />
          <div className="flex flex-1 flex-col gap-2 bg-navy-deep p-5">
            <h3 className="font-heading text-xl font-semibold text-pearl">
              {dish.name}
            </h3>
            <span className="text-xs text-gold-light">{dish.nameZh}</span>
            <p className="text-sm text-pearl/70">{dish.description}</p>
            <Button
              className="mt-3 w-fit bg-gold text-charcoal hover:bg-gold-light"
              size="sm"
              onClick={() => {
                addItem({
                  id: dish.id,
                  name: dish.name,
                  nameZh: dish.nameZh,
                  price: null,
                  isMarketPrice: true,
                })
                toast.success("Added to your order")
              }}
            >
              Add to Order
            </Button>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
