import { create } from "zustand"
import type { CartItem } from "@/lib/store/cartStore"

export interface OrderSummary {
  orderNumber: string
  items: CartItem[]
  subtotal: number
  serviceCharge: number
  sst: number
  total: number
  diningPreference: string
  name: string
  phone: string
  email: string
}

interface OrderState {
  lastOrder: OrderSummary | null
  setLastOrder: (order: OrderSummary) => void
}

export const useOrderStore = create<OrderState>((set) => ({
  lastOrder: null,
  setLastOrder: (order) => set({ lastOrder: order }),
}))
