"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { CheckCircle, Images, AtSign, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useOrderStore } from "@/lib/store/orderStore"
import { restaurantInfo } from "@/lib/data/info"

const suggestions = [
  {
    icon: Images,
    title: "View Our Gallery",
    href: "/gallery",
  },
  {
    icon: AtSign,
    title: "Follow us on Instagram",
    href: restaurantInfo.instagram,
    external: true,
  },
  {
    icon: Building2,
    title: "Explore Moon Palace Group",
    href: restaurantInfo.groupWebsite,
    external: true,
  },
]

export function OrderConfirmationClient() {
  const lastOrder = useOrderStore((s) => s.lastOrder)

  if (!lastOrder) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-24 text-center">
        <h1 className="font-heading text-2xl font-semibold text-charcoal">
          No recent order found
        </h1>
        <p className="text-sm text-muted-foreground">
          Place an order from our menu to see your confirmation here.
        </p>
        <Button
          className="bg-gold text-charcoal hover:bg-gold-light"
          nativeButton={false}
          render={<Link href="/menu" />}
        >
          Browse Menu
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-8 px-4 py-20 text-center sm:px-6">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="flex size-20 items-center justify-center rounded-full bg-teal/10"
      >
        <CheckCircle className="size-12 text-teal" />
      </motion.div>

      <div>
        <h1 className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl">
          Order Received!
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Order #{lastOrder.orderNumber}
        </p>
      </div>

      <div className="w-full rounded-xl border border-border bg-card p-6 text-left shadow-sm">
        <h2 className="font-heading text-lg font-semibold text-charcoal">Summary</h2>
        <ul className="mt-3 flex flex-col gap-1 text-sm text-muted-foreground">
          {lastOrder.items.map((item) => (
            <li key={`${item.id}-${item.variant ?? ""}`} className="flex justify-between">
              <span>
                {item.qty}× {item.name}
                {item.variant ? ` (${item.variant})` : ""}
              </span>
              <span>
                {item.isMarketPrice || item.price === null
                  ? "Market Price"
                  : `RM ${(item.price * item.qty).toFixed(2)}`}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-border pt-3 text-base font-semibold text-charcoal">
          <span>Total</span>
          <span>RM {lastOrder.total.toFixed(2)}</span>
        </div>
        <div className="mt-4 flex flex-col gap-1 border-t border-border pt-3 text-sm text-muted-foreground">
          <span>Dining Preference: {lastOrder.diningPreference}</span>
          <span>Name: {lastOrder.name}</span>
          <span>Phone: {lastOrder.phone}</span>
          {lastOrder.email && <span>Email: {lastOrder.email}</span>}
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Our team will contact you at <strong>{lastOrder.phone}</strong> to
        confirm your booking and any market-price items.
      </p>

      <div className="w-full">
        <h3 className="font-heading text-lg font-semibold text-charcoal">While you wait...</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {suggestions.map((s) => (
            <a
              key={s.title}
              href={s.href}
              target={s.external ? "_blank" : undefined}
              rel={s.external ? "noopener noreferrer" : undefined}
              className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 text-sm hover:border-gold/40"
            >
              <s.icon className="size-5 text-teal" />
              {s.title}
            </a>
          ))}
        </div>
      </div>

      <Button
        size="lg"
        className="bg-gold text-charcoal hover:bg-gold-light"
        nativeButton={false}
        render={<Link href="/" />}
      >
        Back to Home
      </Button>
    </div>
  )
}
