import type { Metadata } from "next"
import { MenuClient } from "@/components/menu/MenuClient"

export const metadata: Metadata = {
  title: "Menu | Fish Market Cheras 鱼市场餐厅",
  description:
    "Explore our menu of premium live seafood, signature Cantonese mains, crab, prawns, noodles, and desserts — all pork-free.",
}

export default function MenuPage() {
  return <MenuClient />
}
