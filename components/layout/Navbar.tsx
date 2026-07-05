"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { motion } from "framer-motion"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { CartBadge } from "@/components/cart/CartBadge"
import { whatsappReservationLink } from "@/lib/data/info"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservation", label: "Reservation" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const transparent = pathname === "/" && !scrolled

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 w-full transition-colors duration-300",
        transparent
          ? "bg-transparent"
          : "bg-navy/95 shadow-md backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex flex-col leading-none text-pearl">
          <span className="font-heading text-lg font-semibold tracking-wide">
            Fish Market Cheras
          </span>
          <span className="text-xs tracking-widest text-gold-light">鱼市场餐厅</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-sm text-pearl/90 transition-colors hover:text-gold-light",
                  active && "text-gold-light"
                )}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 left-0 h-px w-full bg-gold-light"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3 text-pearl">
          <CartBadge />
          <Button
            size="sm"
            className="hidden bg-gold text-charcoal hover:bg-gold-light sm:inline-flex"
            nativeButton={false}
            render={<a href={whatsappReservationLink} target="_blank" rel="noopener noreferrer" />}
          >
            Reserve via WhatsApp
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger className="lg:hidden" render={<button aria-label="Open menu" />}>
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-2 py-2 text-sm hover:bg-muted"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto px-4 pb-4">
                <Button
                  className="w-full bg-gold text-charcoal hover:bg-gold-light"
                  nativeButton={false}
            render={<a href={whatsappReservationLink} target="_blank" rel="noopener noreferrer" />}
                >
                  Reserve via WhatsApp
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
