"use client"

import { useState } from "react"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/lib/store/cartStore"
import type { MenuItem } from "@/lib/data/menu"

interface MarketPriceModalProps {
  item: MenuItem | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MarketPriceModal({
  item,
  open,
  onOpenChange,
}: MarketPriceModalProps) {
  const addItem = useCartStore((s) => s.addItem)
  const [variant, setVariant] = useState<string | undefined>(undefined)

  if (!item) return null

  function handleConfirm() {
    if (!item) return
    addItem({
      id: item.id,
      name: item.name,
      nameZh: item.nameZh,
      price: null,
      isMarketPrice: true,
      variant: variant ?? item.variant?.[0],
    })
    toast.success("Added to your order")
    onOpenChange(false)
    setVariant(undefined)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{item.name}</DialogTitle>
          <DialogDescription>
            This item is priced by weight and market availability. Price will
            be confirmed before preparation.
          </DialogDescription>
        </DialogHeader>
        {item.variant && (
          <div className="flex flex-wrap gap-2">
            {item.variant.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVariant(v)}
                className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                  (variant ?? item.variant?.[0]) === v
                    ? "border-gold bg-gold/10 text-gold-light"
                    : "border-border text-muted-foreground"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleConfirm} className="bg-gold text-charcoal hover:bg-gold-light">
            Confirm & Add
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
