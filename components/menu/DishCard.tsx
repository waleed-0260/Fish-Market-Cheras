"use client"

import { useState } from "react"
import { toast } from "sonner"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PlaceholderImage } from "@/components/ui/placeholder-image"
import { MarketPriceModal } from "@/components/cart/MarketPriceModal"
import { useCartStore } from "@/lib/store/cartStore"
import type { MenuItem } from "@/lib/data/menu"
import { cn } from "@/lib/utils"

interface DishCardProps {
  item: MenuItem
  featured?: boolean
}

export function DishCard({ item, featured = false }: DishCardProps) {
  const addItem = useCartStore((s) => s.addItem)
  const [modalOpen, setModalOpen] = useState(false)

  function handleAdd() {
    if (item.isMarketPrice) {
      setModalOpen(true)
      return
    }
    addItem({
      id: item.id,
      name: item.name,
      nameZh: item.nameZh,
      price: item.price,
      isMarketPrice: false,
    })
    toast.success("Added to your order")
  }

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm hover:shadow-lg hover:shadow-gold/10",
        featured && "border-gold/40"
      )}
    >
      <PlaceholderImage
        variant="light"
        className={cn("w-full", featured ? "h-56" : "h-40")}
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-heading text-lg font-semibold leading-tight">
              {item.name}
            </h3>
            {item.nameZh && (
              <span className="text-xs text-muted-foreground">{item.nameZh}</span>
            )}
          </div>
          {item.badge && (
            <Badge className="shrink-0 bg-gold/15 text-gold-light hover:bg-gold/15">
              {item.badge}
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{item.description}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-heading text-base font-semibold">
            {item.isMarketPrice ? "Market Price" : `RM ${item.price?.toFixed(2)}`}
          </span>
          <Button
            size="sm"
            onClick={handleAdd}
            className="bg-navy text-pearl hover:bg-navy-deep"
          >
            Add to Order
          </Button>
        </div>
      </div>

      <MarketPriceModal item={item} open={modalOpen} onOpenChange={setModalOpen} />
    </motion.div>
  )
}
