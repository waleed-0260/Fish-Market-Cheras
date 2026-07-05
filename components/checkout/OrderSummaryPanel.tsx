"use client"

import Link from "next/link"
import { Minus, Plus, X } from "lucide-react"
import { PlaceholderImage } from "@/components/ui/placeholder-image"
import { useCartStore, useCartTotals } from "@/lib/store/cartStore"

export function OrderSummaryPanel() {
  const items = useCartStore((s) => s.items)
  const updateQty = useCartStore((s) => s.updateQty)
  const removeItem = useCartStore((s) => s.removeItem)
  const { subtotal, serviceCharge, sst, total } = useCartTotals()
  const hasMarketPriceItems = items.some((i) => i.isMarketPrice)

  return (
    <div className="flex flex-col gap-6 rounded-xl border border-border bg-card p-6 shadow-sm">
      <h2 className="font-heading text-xl font-semibold text-charcoal">Your Order</h2>

      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">Your cart is empty.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {items.map((item) => (
            <li key={`${item.id}-${item.variant ?? ""}`} className="flex gap-3">
              <PlaceholderImage className="size-10 shrink-0 rounded-md" />
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-sm font-medium">{item.name}</span>
                    {item.variant && (
                      <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[11px]">
                        {item.variant}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove item"
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="size-4" />
                  </button>
                </div>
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

      <div className="flex flex-col gap-1 border-t border-border pt-4 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span>RM {subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>10% Service Charge</span>
          <span>RM {serviceCharge.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>6% SST</span>
          <span>RM {sst.toFixed(2)}</span>
        </div>
        <div className="mt-1 flex justify-between border-t border-border pt-2 text-base font-semibold text-charcoal">
          <span>Total</span>
          <span>RM {total.toFixed(2)}</span>
        </div>
        {hasMarketPriceItems && (
          <p className="mt-1 text-xs text-gold-light">
            Market Price items will be confirmed by our team before preparation.
          </p>
        )}
      </div>

      <Link href="/menu" className="text-sm text-teal underline underline-offset-2">
        ← Back to Menu
      </Link>
    </div>
  )
}
