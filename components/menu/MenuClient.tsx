"use client"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { DishCard } from "@/components/menu/DishCard"
import { menuCategories } from "@/lib/data/menu"

export function MenuClient() {
  return (
    <div className="flex flex-col">
      <section className="bg-navy py-14 text-center text-pearl">
        <h1 className="font-heading text-4xl font-semibold sm:text-5xl">Our Menu</h1>
        <p className="mt-3 text-pearl/70">All dishes are pork-free.</p>
      </section>

      <div className="sticky top-16 z-30 border-b border-gold/20 bg-gold/10 px-4 py-2 text-center text-xs text-charcoal sm:text-sm">
        Live seafood is priced by weight. Our team will confirm pricing when
        you select from the tank.
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Tabs defaultValue={menuCategories[0].id}>
          <TabsList className="sticky top-[6.5rem] z-20 mb-8 flex h-auto w-full flex-wrap justify-start gap-2 bg-cream p-2">
            {menuCategories.map((cat) => (
              <TabsTrigger key={cat.id} value={cat.id} className="px-3 py-1.5">
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuCategories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id}>
              <div
                className={
                  cat.id === "premium-live-seafood"
                    ? "grid grid-cols-1 gap-6 sm:grid-cols-2"
                    : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                }
              >
                {cat.items.map((item) => (
                  <DishCard
                    key={item.id}
                    item={item}
                    featured={cat.id === "premium-live-seafood"}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}
