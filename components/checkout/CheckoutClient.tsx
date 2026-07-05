"use client"

import { OrderSummaryPanel } from "@/components/checkout/OrderSummaryPanel"
import { CheckoutForm } from "@/components/checkout/CheckoutForm"

export function CheckoutClient() {
  return (
    <div className="flex flex-col">
      <section className="bg-navy py-14 text-center text-pearl">
        <h1 className="font-heading text-4xl font-semibold sm:text-5xl">Checkout</h1>
      </section>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="order-2 lg:order-1">
          <OrderSummaryPanel />
        </div>
        <div className="order-1 lg:order-2">
          <CheckoutForm />
        </div>
      </div>
    </div>
  )
}
