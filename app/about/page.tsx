import type { Metadata } from "next"
import Link from "next/link"
import { Award } from "lucide-react"
import { RevealSection } from "@/components/home/RevealSection"
import { PlaceholderImage } from "@/components/ui/placeholder-image"
import { differentiators, moonPalaceGroupRestaurants, restaurantInfo } from "@/lib/data/info"

export const metadata: Metadata = {
  title: "About | Fish Market Cheras 鱼市场餐厅",
  description:
    "The story behind Fish Market Cheras — pork-free fine dining Cantonese seafood, live tank selection, and the Moon Palace Group heritage.",
}

const galleryTeaser = Array.from({ length: 6 })

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-navy py-20 text-pearl">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-semibold sm:text-5xl">
            Our Story
          </h1>
          <p className="mt-6 text-pearl/80">
            Fish Market Cheras is one of Kuala Lumpur&apos;s hidden gems — a
            pork-free fine dining Cantonese seafood restaurant tucked in
            Kampung Cheras Baru. Unlike the rowdy hawker-style seafood spots
            of Jalan Alor or PJ, we sit at the premium end: fine dining
            presentation, live seafood displayed at the entrance, tables
            spaced far apart, two floors of dining, and private rooms for
            celebrations and corporate events.
          </p>
          <p className="mt-4 text-pearl/80">
            The &ldquo;fish market&rdquo; theme is literal. Guests can see live
            fish swimming in tanks and bird&apos;s nests hanging from the
            ceiling as they walk in — selecting their own seafood before it&apos;s
            prepared, market-style, then served with the polish of true
            Cantonese fine dining. Our signature Sashimi Lobster is served
            three ways from a single lobster, wasting nothing.
          </p>
        </div>
      </section>

      <RevealSection className="bg-pearl py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-semibold text-charcoal sm:text-4xl">
            What Makes Us Different
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-card p-6 text-center shadow-sm"
              >
                <h3 className="font-heading text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-navy-deep py-14 text-pearl">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 px-4 text-center sm:px-6 lg:px-8">
          <Award className="size-8 text-gold-light" />
          <p className="text-lg">
            Proudly listed by <span className="font-heading text-gold-light">Tatler Asia</span>
            {" "}among Kuala Lumpur&apos;s notable dining destinations.
          </p>
        </div>
      </RevealSection>

      <RevealSection className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl">
            The Moon Palace Group Family
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Fish Market Cheras is part of Moon Palace Group — a 5-restaurant
            Chinese fine dining group across KL and Puchong.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {moonPalaceGroupRestaurants.map((r) => (
              <div
                key={r.name}
                className="rounded-lg border border-border bg-card p-4"
              >
                <h3 className="font-heading text-base font-semibold text-charcoal">
                  {r.name}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">{r.description}</p>
              </div>
            ))}
          </div>
          <a
            href={restaurantInfo.groupWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block text-sm font-medium text-teal underline underline-offset-4 hover:text-teal-light"
          >
            Visit moonpalace.com.my →
          </a>
        </div>
      </RevealSection>

      <RevealSection className="bg-navy py-20 text-pearl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
            Private Dining
          </h2>
          <p className="mt-3 max-w-2xl text-pearl/70">
            Two dining floors and dedicated private rooms — seating up to
            {" "}{restaurantInfo.capacity} pax for corporate functions and
            celebrations.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <PlaceholderImage variant="dark" className="h-56 rounded-lg" label="2 Floors" />
            <PlaceholderImage variant="dark" className="h-56 rounded-lg" label="320 Pax Capacity" />
            <PlaceholderImage variant="dark" className="h-56 rounded-lg" label="Private Rooms" />
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-pearl py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl">
              Gallery
            </h2>
            <Link
              href="/gallery"
              className="text-sm font-medium text-teal underline underline-offset-4 hover:text-teal-light"
            >
              View Full Gallery →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {galleryTeaser.map((_, i) => (
              <PlaceholderImage key={i} variant="light" className="aspect-square rounded-lg" />
            ))}
          </div>
        </div>
      </RevealSection>
    </div>
  )
}
