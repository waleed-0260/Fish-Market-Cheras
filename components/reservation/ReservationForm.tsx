"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckCircle } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const occasions = [
  "Family Dinner",
  "Birthday",
  "Corporate Dinner",
  "Wedding Banquet",
  "Private Room",
]

export function ReservationForm() {
  const [submitted, setSubmitted] = useState(false)
  const [session, setSession] = useState("dinner")
  const [occasion, setOccasion] = useState("Family Dinner")
  const [roomPref, setRoomPref] = useState("ground")

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = formData.get("name")
    const phone = formData.get("phone")
    if (!name || !phone) {
      toast.error("Please fill in your name and phone number")
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="flex flex-col items-center gap-4 rounded-xl border border-gold/30 bg-card py-16 text-center"
      >
        <CheckCircle className="size-14 text-teal" />
        <h2 className="font-heading text-2xl font-semibold text-charcoal">
          Reservation Request Received!
        </h2>
        <p className="max-w-sm text-sm text-muted-foreground">
          Our team will contact you shortly to confirm your booking.
        </p>
      </motion.div>
    )
  }

  return (
    <AnimatePresence>
      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 rounded-xl border border-border bg-card p-6 shadow-sm"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" required placeholder="Your name" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" name="phone" required placeholder="+60 12-345 6789" />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email (optional)</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" />
        </div>

        <Separator />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="date">Date</Label>
            <Input id="date" name="date" type="date" required />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label>Session</Label>
            <RadioGroup value={session} onValueChange={setSession} className="flex gap-4 pt-1">
              <label className="flex items-center gap-2 text-sm">
                <RadioGroupItem value="lunch" /> Lunch 11:00 AM
              </label>
              <label className="flex items-center gap-2 text-sm">
                <RadioGroupItem value="dinner" /> Dinner 5:30 PM
              </label>
            </RadioGroup>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="pax">Party Size</Label>
            <Input id="pax" name="pax" type="number" min={1} required placeholder="e.g. 6" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label>Occasion</Label>
            <Select value={occasion} onValueChange={(v) => setOccasion(v ?? occasions[0])}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {occasions.map((o) => (
                  <SelectItem key={o} value={o}>
                    {o}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {occasion === "Private Room" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="grid grid-cols-1 gap-4 rounded-lg bg-muted p-4 sm:grid-cols-2"
          >
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="estimatedPax">Estimated Pax</Label>
              <Input id="estimatedPax" name="estimatedPax" type="number" min={1} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Room Preference</Label>
              <RadioGroup value={roomPref} onValueChange={setRoomPref} className="flex gap-4 pt-1">
                <label className="flex items-center gap-2 text-sm">
                  <RadioGroupItem value="ground" /> Ground Floor
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <RadioGroupItem value="first" /> 1st Floor
                </label>
              </RadioGroup>
            </div>
          </motion.div>
        )}

        <Button type="submit" size="lg" className="bg-gold text-charcoal hover:bg-gold-light">
          Submit Reservation
        </Button>
      </motion.form>
    </AnimatePresence>
  )
}
