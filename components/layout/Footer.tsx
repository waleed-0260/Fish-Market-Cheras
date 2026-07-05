import Link from "next/link"
import { Phone, Mail, MapPin, Clock, AtSign, Globe } from "lucide-react"
import { restaurantInfo } from "@/lib/data/info"

export function Footer() {
  return (
    <footer className="bg-navy text-pearl/80">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <h3 className="font-heading text-lg font-semibold text-pearl">
            Fish Market Cheras
          </h3>
          <p className="text-sm text-gold-light">鱼市场餐厅</p>
          <p className="mt-3 text-sm">
            Pork-free fine dining, fresh live seafood, and authentic
            Cantonese cuisine in Kampung Cheras Baru.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <h4 className="mb-1 font-heading text-base text-gold-light">Contact</h4>
          <span className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            {restaurantInfo.address}
          </span>
          <span className="flex items-center gap-2">
            <Phone className="size-4 shrink-0" />
            {restaurantInfo.phone1}
          </span>
          <span className="flex items-center gap-2">
            <Phone className="size-4 shrink-0" />
            {restaurantInfo.phone2}
          </span>
          <span className="flex items-center gap-2">
            <Mail className="size-4 shrink-0" />
            {restaurantInfo.email}
          </span>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <h4 className="mb-1 font-heading text-base text-gold-light">Hours</h4>
          <span className="flex items-center gap-2">
            <Clock className="size-4 shrink-0" />
            Lunch: {restaurantInfo.hoursLunch}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="size-4 shrink-0" />
            Dinner: {restaurantInfo.hoursDinner}
          </span>
          <p className="mt-2 text-xs text-pearl/60">
            All dishes are pork-free.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <h4 className="mb-1 font-heading text-base text-gold-light">Connect</h4>
          <a
            href={restaurantInfo.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-gold-light"
          >
            <AtSign className="size-4 shrink-0" />
            {restaurantInfo.instagramHandle}
          </a>
          <a
            href={restaurantInfo.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-gold-light"
          >
            <Globe className="size-4 shrink-0" />
            Facebook
          </a>
          <a
            href={restaurantInfo.groupWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-xs underline underline-offset-2 hover:text-gold-light"
          >
            Part of Moon Palace Group →
          </a>
        </div>
      </div>

      <div className="border-t border-pearl/10 py-4 text-center text-xs text-pearl/50">
        © {new Date().getFullYear()} Fish Market Cheras — Moon Palace Group
      </div>
    </footer>
  )
}
