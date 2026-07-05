import type { Metadata } from "next"
import { OrderConfirmationClient } from "@/components/checkout/OrderConfirmationClient"

export const metadata: Metadata = {
  title: "Order Received | Fish Market Cheras 鱼市场餐厅",
  description: "Your order has been received.",
}

export default function OrderConfirmationPage() {
  return <OrderConfirmationClient />
}
