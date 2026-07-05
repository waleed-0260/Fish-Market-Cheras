"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PlaceholderImage } from "@/components/ui/placeholder-image"
import { useCartStore, useCartTotals } from "@/lib/store/cartStore"
import { useOrderStore } from "@/lib/store/orderStore"
import { restaurantInfo } from "@/lib/data/info"

const occasionOptions = [
  "None",
  "Birthday",
  "Anniversary",
  "Corporate",
  "Family Gathering",
  "Wedding Banquet",
]

function generateOrderNumber() {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export function CheckoutForm() {
  const router = useRouter()
  const items = useCartStore((s) => s.items)
  const clearCart = useCartStore((s) => s.clearCart)
  const { subtotal, serviceCharge, sst, total } = useCartTotals()
  const setLastOrder = useOrderStore((s) => s.setLastOrder)

  const [diningPreference, setDiningPreference] = useState("dine-in")
  const [tablePreference, setTablePreference] = useState("indoor")
  const [occasion, setOccasion] = useState("None")
  const [surpriseDecor, setSurpriseDecor] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("restaurant")

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = String(formData.get("name") ?? "").trim()
    const phone = String(formData.get("phone") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()

    if (!name) {
      toast.error("Please enter your full name")
      return
    }
    if (!phone) {
      toast.error("Please enter your phone number")
      return
    }
    if (items.length === 0) {
      toast.error("Your cart is empty")
      return
    }

    setLastOrder({
      orderNumber: generateOrderNumber(),
      items,
      subtotal,
      serviceCharge,
      sst,
      total,
      diningPreference,
      name,
      phone,
      email,
    })
    clearCart()
    router.push("/order-confirmation")
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onSubmit={handleSubmit}
      className="flex flex-col gap-8 rounded-xl border border-border bg-card p-6 shadow-sm"
    >
      <section className="flex flex-col gap-4">
        <h2 className="font-heading text-lg font-semibold text-charcoal">
          Dining Preference
        </h2>
        <RadioGroup
          value={diningPreference}
          onValueChange={setDiningPreference}
          className="flex flex-wrap gap-4"
        >
          <label className="flex items-center gap-2 text-sm">
            <RadioGroupItem value="dine-in" /> Dine-In
          </label>
          <label className="flex items-center gap-2 text-sm">
            <RadioGroupItem value="takeaway" /> Takeaway
          </label>
          <label className="flex items-center gap-2 text-sm">
            <RadioGroupItem value="curbside" /> Curbside Pickup
          </label>
        </RadioGroup>

        {diningPreference === "dine-in" ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="date">Date</Label>
              <Input id="date" name="date" type="date" required />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Session</Label>
              <Select defaultValue="dinner" name="session">
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lunch">Lunch 11:00 AM</SelectItem>
                  <SelectItem value="dinner">Dinner 5:30 PM</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="partySize">Party Size</Label>
              <Input id="partySize" name="partySize" type="number" min={1} required />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Table Preference</Label>
              <RadioGroup
                value={tablePreference}
                onValueChange={setTablePreference}
                className="flex gap-4 pt-1"
              >
                <label className="flex items-center gap-2 text-sm">
                  <RadioGroupItem value="indoor" /> Indoor
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <RadioGroupItem value="outdoor" /> Outdoor
                </label>
              </RadioGroup>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex flex-col gap-1.5"
          >
            <Label htmlFor="pickupTime">Pickup Time</Label>
            <Input id="pickupTime" name="pickupTime" type="time" required />
          </motion.div>
        )}
      </section>

      <Separator />

      <section className="flex flex-col gap-4">
        <h2 className="font-heading text-lg font-semibold text-charcoal">
          Contact Details
        </h2>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" name="name" required placeholder="Your name" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="phone">Phone Number</Label>
          <div className="flex items-center gap-2">
            <span className="rounded-md border border-input px-2 py-1.5 text-sm text-muted-foreground">
              +60
            </span>
            <Input id="phone" name="phone" required placeholder="12-345 6789" />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email Address (optional)</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="requests">Special Requests</Label>
          <Textarea
            id="requests"
            name="requests"
            placeholder="Allergies, occasion, dietary notes..."
          />
        </div>
      </section>

      <Separator />

      <section className="flex flex-col gap-4">
        <h2 className="font-heading text-lg font-semibold text-charcoal">
          Occasion (optional)
        </h2>
        <Select value={occasion} onValueChange={(v) => setOccasion(v ?? "None")}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {occasionOptions.map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {(occasion === "Birthday" || occasion === "Anniversary") && (
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={surpriseDecor}
              onCheckedChange={(checked) => setSurpriseDecor(checked === true)}
            />
            Shall we prepare a surprise decoration?
          </label>
        )}

        {(occasion === "Corporate" || occasion === "Wedding Banquet") && (
          <p className="rounded-lg bg-muted p-3 text-sm text-muted-foreground">
            For {occasion.toLowerCase()} packages, please contact us at{" "}
            <a href={`mailto:${restaurantInfo.email}`} className="text-teal underline underline-offset-2">
              {restaurantInfo.email}
            </a>
            .
          </p>
        )}
      </section>

      <Separator />

      <section className="flex flex-col gap-4">
        <h2 className="font-heading text-lg font-semibold text-charcoal">
          Payment Method
        </h2>
        <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="flex flex-col gap-2">
          <label className="flex items-center gap-2 text-sm">
            <RadioGroupItem value="restaurant" /> Pay at Restaurant
          </label>
          <label className="flex items-center gap-2 text-sm">
            <RadioGroupItem value="online" /> Online Transfer (TNG / DuitNow)
          </label>
        </RadioGroup>

        {paymentMethod === "online" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex flex-col items-center gap-2 rounded-lg bg-muted p-4"
          >
            <PlaceholderImage className="size-32 rounded-md" label="QR Code" />
            <p className="text-center text-xs text-muted-foreground">
              Our team will send payment details via WhatsApp after confirming your order.
            </p>
          </motion.div>
        )}
      </section>

      <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
        <Button
          type="submit"
          size="lg"
          className="w-full bg-gold text-charcoal hover:bg-gold-light"
        >
          Place Order
        </Button>
      </motion.div>
    </motion.form>
  )
}
