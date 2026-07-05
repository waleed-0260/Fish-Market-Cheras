import type { Metadata } from "next"
import Link from "next/link"
import { Award, Ban, Fish, Users } from "lucide-react"
import { HeroSection } from "@/components/home/HeroSection"
import { ExperienceSteps } from "@/components/home/ExperienceSteps"
import { SignatureDishesCarousel } from "@/components/home/SignatureDishesCarousel"
import { FinestSection } from "@/components/home/FinestSection"
import { RevealSection } from "@/components/home/RevealSection"
import { PlaceholderImage } from "@/components/ui/placeholder-image"
import { Button } from "@/components/ui/button"
import { restaurantInfo } from "@/lib/data/info"

export const metadata: Metadata = {
  title: "Fish Market Cheras 鱼市场餐厅 | Fine Dining, Fresh From the Tank",
  description:
    "Pork-free fine dining Cantonese seafood in Kampung Cheras Baru, Kuala Lumpur. Live tank selection, private rooms for up to 320 pax.",
}

const badges = [
  { icon: Ban, label: "Pork-Free" },
  { icon: Fish, label: "Live Seafood Daily" },
  { icon: Users, label: "Private Dining Rooms" },
  { icon: Award, label: "Tatler Asia Listed" },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />

      <div className="border-y border-gold/20 bg-navy-deep">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-4 text-sm text-pearl/90 sm:px-6 lg:px-8">
          {badges.map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-2">
              <Icon className="size-4 text-gold-light" />
              {label}
            </span>
          ))}
        </div>
      </div>

      <RevealSection className="bg-pearl py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-semibold text-charcoal sm:text-4xl">
            The Fish Market Experience
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            From tank to table — a live seafood journey, prepared with
            Cantonese fine dining craftsmanship.
          </p>
          <ExperienceSteps />
        </div>
      </RevealSection>

      <RevealSection className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl">
            Signature Dishes
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            A taste of our kitchen&apos;s most-loved creations.
          </p>
          <SignatureDishesCarousel />
        </div>
      </RevealSection>

      <RevealSection className="bg-navy py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-pearl sm:text-4xl">
            Our Finest
          </h2>
          <p className="mt-3 max-w-2xl text-pearl/70">
            Three centrepiece dishes that define the Fish Market Cheras experience.
          </p>
          <FinestSection />
        </div>
      </RevealSection>

      <RevealSection className="bg-pearl py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl">
            Perfect for Celebrations
          </h2>
          <p className="mt-3 text-muted-foreground">
            Private Rooms for 10–{restaurantInfo.capacity} Pax — birthdays,
            corporate dinners, and family reunion banquets.
          </p>
          <Button
            size="lg"
            className="mt-6 bg-gold text-charcoal hover:bg-gold-light"
            nativeButton={false}
            render={<Link href="/reservation" />}
          >
            Reserve a Table
          </Button>
        </div>
      </RevealSection>

      <RevealSection className="bg-cream py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
          <PlaceholderImage variant="light" className="h-20 w-40 rounded-md" />
          <h3 className="font-heading text-xl font-semibold text-charcoal">
            Part of the Moon Palace Group
          </h3>
          <p className="max-w-xl text-sm text-muted-foreground">
            5 restaurants across Kuala Lumpur &amp; Puchong, known for wedding
            banquets, VIP private rooms, and live seafood.
          </p>
          <a
            href={restaurantInfo.groupWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-teal underline underline-offset-4 hover:text-teal-light"
          >
            Visit moonpalace.com.my →
          </a>
        </div>
      </RevealSection>

      <RevealSection className="bg-navy py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 text-pearl sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <h3 className="font-heading text-xl font-semibold text-gold-light">Location</h3>
            <p className="mt-2 text-sm text-pearl/80">{restaurantInfo.address}</p>
          </div>
          <div>
            <h3 className="font-heading text-xl font-semibold text-gold-light">Hours</h3>
            <p className="mt-2 text-sm text-pearl/80">Lunch: {restaurantInfo.hoursLunch}</p>
            <p className="text-sm text-pearl/80">Dinner: {restaurantInfo.hoursDinner}</p>
          </div>
        </div>
      </RevealSection>
    </div>
  )
}
