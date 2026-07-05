"use client"

import { ShoppingBag } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useCartStore, useCartCount } from "@/lib/store/cartStore"

export function CartBadge() {
  const toggleCart = useCartStore((s) => s.toggleCart)
  const count = useCartCount()

  return (
    <button
      type="button"
      onClick={() => toggleCart(true)}
      aria-label="Open cart"
      className="relative inline-flex items-center justify-center rounded-full p-2 text-current transition-colors hover:text-gold-light"
    >
      <ShoppingBag className="size-5" />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute -top-1 -right-1 flex size-4.5 items-center justify-center rounded-full bg-gold text-[10px] font-semibold text-charcoal"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}
