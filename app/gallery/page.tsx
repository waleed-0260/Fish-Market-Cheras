import type { Metadata } from "next"
import { GalleryClient } from "@/components/gallery/GalleryClient"

export const metadata: Metadata = {
  title: "Gallery | Fish Market Cheras 鱼市场餐厅",
  description:
    "Browse photos of our live seafood tanks, signature dishes, private dining rooms, and restaurant ambience.",
}

export default function GalleryPage() {
  return <GalleryClient />
}
