import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartSidebar } from "@/components/cart/CartSidebar";
import { Toaster } from "@/components/ui/sonner";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fish Market Cheras 鱼市场餐厅 | Pork-Free Fine Dining Seafood, KL",
  description:
    "Pork-Free Fine Dining · Fresh Live Seafood · Authentic Cantonese Cuisine in Kampung Cheras Baru, Kuala Lumpur. Part of the Moon Palace Group.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-pearl text-charcoal">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
        <CartSidebar />
        <Toaster />
      </body>
    </html>
  );
}
