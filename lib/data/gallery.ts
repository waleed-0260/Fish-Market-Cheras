export type GalleryFilter =
  | "All"
  | "Live Seafood & Tank"
  | "Signature Dishes"
  | "Private Dining"
  | "Ambience"

export interface GalleryImage {
  id: string
  name: string
  description: string
  category: Exclude<GalleryFilter, "All">
  tall?: boolean
}

export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    name: "Live Tank Entrance",
    description: "Guests select live seafood from tanks at the entrance.",
    category: "Live Seafood & Tank",
    tall: true,
  },
  {
    id: "g2",
    name: "Sashimi Lobster",
    description: "Our signature three-way lobster preparation.",
    category: "Signature Dishes",
  },
  {
    id: "g3",
    name: "Private Room",
    description: "Elegant private dining for celebrations.",
    category: "Private Dining",
  },
  {
    id: "g4",
    name: "Bird's Nest Ceiling",
    description: "Bird's nests hang above the entrance, our namesake decor.",
    category: "Ambience",
    tall: true,
  },
  {
    id: "g5",
    name: "Alaskan King Crab",
    description: "Prepared salted egg style.",
    category: "Signature Dishes",
  },
  {
    id: "g6",
    name: "Ground Floor Dining",
    description: "Spacious tables, quiet and relaxed atmosphere.",
    category: "Ambience",
  },
  {
    id: "g7",
    name: "Fish Tank Selection",
    description: "Fresh garoupa and coral trout swimming live.",
    category: "Live Seafood & Tank",
  },
  {
    id: "g8",
    name: "Grilled Stingray",
    description: "Smoky sambal-grilled stingray, a fan favourite.",
    category: "Signature Dishes",
    tall: true,
  },
  {
    id: "g9",
    name: "Banquet Setup",
    description: "Round tables set for a wedding banquet.",
    category: "Private Dining",
  },
  {
    id: "g10",
    name: "Second Floor Hall",
    description: "Our upper dining floor, ideal for larger groups.",
    category: "Ambience",
  },
  {
    id: "g11",
    name: "Live Prawns",
    description: "Fresh prawns selected before preparation.",
    category: "Live Seafood & Tank",
  },
  {
    id: "g12",
    name: "Double-Boiled Bird's Nest Soup",
    description: "Our premium dessert, double-boiled for clarity.",
    category: "Signature Dishes",
    tall: true,
  },
]
