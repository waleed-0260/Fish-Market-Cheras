import { create } from "zustand"

export interface CartItem {
  id: string
  name: string
  nameZh?: string
  price: number | null
  isMarketPrice: boolean
  qty: number
  notes?: string
  variant?: string
}

interface CartState {
  items: CartItem[]
  isOpen: boolean
  addItem: (item: Omit<CartItem, "qty"> & { qty?: number }) => void
  removeItem: (id: string) => void
  updateQty: (id: string, qty: number) => void
  clearCart: () => void
  toggleCart: (open?: boolean) => void
}

function computeTotals(items: CartItem[]) {
  const subtotal = items.reduce(
    (sum, item) => sum + (item.isMarketPrice || item.price === null ? 0 : item.price * item.qty),
    0
  )
  const serviceCharge = subtotal * 0.1
  const sst = (subtotal + serviceCharge) * 0.06
  const total = subtotal + serviceCharge + sst
  return { subtotal, serviceCharge, sst, total }
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  isOpen: false,
  addItem: (item) =>
    set((state) => {
      const existing = state.items.find(
        (i) => i.id === item.id && i.variant === item.variant
      )
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === existing.id && i.variant === existing.variant
              ? { ...i, qty: i.qty + (item.qty ?? 1) }
              : i
          ),
        }
      }
      return {
        items: [...state.items, { ...item, qty: item.qty ?? 1 }],
      }
    }),
  removeItem: (id) =>
    set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  updateQty: (id, qty) =>
    set((state) => ({
      items:
        qty <= 0
          ? state.items.filter((i) => i.id !== id)
          : state.items.map((i) => (i.id === id ? { ...i, qty } : i)),
    })),
  clearCart: () => set({ items: [] }),
  toggleCart: (open) =>
    set((state) => ({ isOpen: open ?? !state.isOpen })),
}))

export function useCartTotals() {
  const items = useCartStore((s) => s.items)
  return computeTotals(items)
}

export function useCartCount() {
  return useCartStore((s) => s.items.reduce((sum, i) => sum + i.qty, 0))
}
