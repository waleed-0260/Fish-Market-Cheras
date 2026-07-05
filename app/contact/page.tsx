import type { Metadata } from "next"
import { MapPin, Phone, Mail, Clock, AtSign, Globe, Ban } from "lucide-react"
import { PlaceholderImage } from "@/components/ui/placeholder-image"
import { restaurantInfo } from "@/lib/data/info"

export const metadata: Metadata = {
  title: "Contact | Fish Market Cheras 鱼市场餐厅",
  description:
    "Find our address, phone numbers, opening hours, and social links for Fish Market Cheras in Kampung Cheras Baru, Kuala Lumpur.",
}

export default function ContactPage() {
  const mapsQuery = encodeURIComponent(restaurantInfo.address)

  return (
    <div className="flex flex-col">
      <section className="bg-navy py-14 text-center text-pearl">
        <h1 className="font-heading text-4xl font-semibold sm:text-5xl">Contact Us</h1>
      </section>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-3">
            <MapPin className="mt-1 size-5 shrink-0 text-teal" />
            <div>
              <h3 className="font-heading text-lg font-semibold text-charcoal">Address</h3>
              <p className="text-sm text-muted-foreground">{restaurantInfo.address}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-sm text-teal underline underline-offset-2"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-1 size-5 shrink-0 text-teal" />
            <div>
              <h3 className="font-heading text-lg font-semibold text-charcoal">Phone</h3>
              <p className="text-sm text-muted-foreground">{restaurantInfo.phone1}</p>
              <p className="text-sm text-muted-foreground">{restaurantInfo.phone2}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="mt-1 size-5 shrink-0 text-teal" />
            <div>
              <h3 className="font-heading text-lg font-semibold text-charcoal">Email</h3>
              <p className="text-sm text-muted-foreground">{restaurantInfo.email}</p>
              <p className="text-xs text-muted-foreground">For banquet &amp; corporate enquiries</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="mt-1 size-5 shrink-0 text-teal" />
            <div>
              <h3 className="font-heading text-lg font-semibold text-charcoal">Hours</h3>
              <table className="mt-1 text-sm text-muted-foreground">
                <tbody>
                  <tr>
                    <td className="pr-4 font-medium text-charcoal">Lunch</td>
                    <td>{restaurantInfo.hoursLunch}</td>
                  </tr>
                  <tr>
                    <td className="pr-4 font-medium text-charcoal">Dinner</td>
                    <td>{restaurantInfo.hoursDinner}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Ban className="mt-1 size-5 shrink-0 text-teal" />
            <p className="text-sm text-muted-foreground">
              All dishes served at Fish Market Cheras are pork-free.
            </p>
          </div>

          <div className="flex gap-4 pt-2">
            <a
              href={restaurantInfo.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-charcoal hover:text-teal"
            >
              <AtSign className="size-4" /> {restaurantInfo.instagramHandle}
            </a>
            <a
              href={restaurantInfo.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-charcoal hover:text-teal"
            >
              <Globe className="size-4" /> Facebook
            </a>
          </div>

          <a
            href={restaurantInfo.groupWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-teal underline underline-offset-2"
          >
            Part of Moon Palace Group — moonpalace.com.my →
          </a>
        </div>

        <PlaceholderImage variant="light" className="h-80 w-full rounded-xl lg:h-full" label="Map" />
      </div>
    </div>
  )
}
