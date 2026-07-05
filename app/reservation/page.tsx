import type { Metadata } from "next"
import { ReservationForm } from "@/components/reservation/ReservationForm"
import { Phone } from "lucide-react"
import { restaurantInfo, whatsappReservationLink } from "@/lib/data/info"

export const metadata: Metadata = {
  title: "Reservation | Fish Market Cheras 鱼市场餐厅",
  description:
    "Reserve a table at Fish Market Cheras via WhatsApp, phone, or our booking form. Private rooms available for celebrations and corporate events.",
}

export default function ReservationPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-navy py-14 text-center text-pearl">
        <h1 className="font-heading text-4xl font-semibold sm:text-5xl">Reservation</h1>
        <p className="mt-3 text-pearl/70">
          We recommend booking ahead, especially for dinner around 7 PM.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappReservationLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-gold px-6 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-gold-light"
          >
            Reserve via WhatsApp
          </a>
          <a
            href={`tel:${restaurantInfo.phone1.replace(/\s/g, "")}`}
            className="flex items-center gap-2 rounded-lg border border-pearl/30 px-6 py-2.5 text-sm font-semibold text-pearl transition-colors hover:bg-pearl/10"
          >
            <Phone className="size-4" />
            {restaurantInfo.phone1}
          </a>
        </div>
      </section>

      <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 lg:px-8">
        <ReservationForm />

        <p className="mt-8 text-center text-sm text-muted-foreground">
          For large group banquets (50+ pax), please contact us at{" "}
          <a href={`mailto:${restaurantInfo.email}`} className="text-teal underline underline-offset-2">
            {restaurantInfo.email}
          </a>
          .
        </p>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Part of Moon Palace Group —{" "}
          <a
            href={restaurantInfo.groupWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal underline underline-offset-2"
          >
            explore wedding banquet packages
          </a>
          .
        </p>
      </div>
    </div>
  )
}
