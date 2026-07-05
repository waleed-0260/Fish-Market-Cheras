import type { Metadata } from "next"
import { CheckoutClient } from "@/components/checkout/CheckoutClient"

export const metadata: Metadata = {
  title: "Checkout | Fish Market Cheras 鱼市场餐厅",
  description: "Review your order and complete your booking details.",
}

export default function CheckoutPage() {
  return <CheckoutClient />
}
