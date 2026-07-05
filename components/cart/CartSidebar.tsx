"use client"

import { useRouter } from "next/navigation"
import { Minus, Plus, X } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { PlaceholderImage } from "@/components/ui/placeholder-image"
import { useCartStore, useCartTotals } from "@/lib/store/cartStore"

export function CartSidebar() {
  const router = useRouter()
  const items = useCartStore((s) => s.items)
  const isOpen = useCartStore((s) => s.isOpen)
  const toggleCart = useCartStore((s) => s.toggleCart)
  const updateQty = useCartStore((s) => s.updateQty)
  const removeItem = useCartStore((s) => s.removeItem)
  const { subtotal, serviceCharge, sst, total } = useCartTotals()
  const hasMarketPriceItems = items.some((i) => i.isMarketPrice)

  return (
    <Sheet open={isOpen} onOpenChange={(open) => toggleCart(open)}>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Your Order</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4">
          {items.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Your order is empty.
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li key={`${item.id}-${item.variant ?? ""}`} className="flex gap-3">
                  <PlaceholderImage className="size-14 shrink-0 rounded-md" />
                  <div className="flex flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-medium">{item.name}</span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove item"
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                    {item.variant && (
                      <span className="w-fit rounded-full bg-muted px-2 py-0.5 text-[11px]">
                        {item.variant}
                      </span>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="rounded-full border border-border p-1 hover:bg-muted"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="w-4 text-center text-sm">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="rounded-full border border-border p-1 hover:bg-muted"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <span className="text-sm font-medium">
                        {item.isMarketPrice || item.price === null
                          ? "Market Price"
                          : `RM ${(item.price * item.qty).toFixed(2)}`}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <SheetFooter className="border-t border-border">
          <div className="flex flex-col gap-1 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>RM {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Service Charge (10%)</span>
              <span>RM {serviceCharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>SST (6%)</span>
              <span>RM {sst.toFixed(2)}</span>
            </div>
            <div className="mt-1 flex justify-between border-t border-border pt-2 text-base font-semibold">
              <span>Total</span>
              <span>RM {total.toFixed(2)}</span>
            </div>
            {hasMarketPriceItems && (
              <p className="mt-1 text-xs text-gold-light">
                Market Price items will be confirmed by our team before preparation.
              </p>
            )}
          </div>
          <Button
            disabled={items.length === 0}
            className="w-full bg-gold text-charcoal hover:bg-gold-light"
            onClick={() => {
              toggleCart(false)
              router.push("/checkout")
            }}
          >
            Proceed to Checkout
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
