export type Badge = "Chef's Signature" | "Tatler Pick" | "Must Try" | "Premium"

export interface MenuItem {
  id: string
  name: string
  nameZh?: string
  description: string
  price: number | null
  isMarketPrice: boolean
  badge?: Badge
  variant?: string[]
}

export interface MenuCategory {
  id: string
  label: string
  items: MenuItem[]
}

export const menuCategories: MenuCategory[] = [
  {
    id: "premium-live-seafood",
    label: "Premium Live Seafood",
    items: [
      {
        id: "sashimi-lobster",
        name: "Sashimi Lobster (3-Way Preparation)",
        nameZh: "刺身龙虾",
        description:
          "Fresh lobster served sashimi-style on ice, then hotpot shabu-style, then fried with noodles — a zero-waste three-way preparation.",
        price: null,
        isMarketPrice: true,
        badge: "Chef's Signature",
      },
      {
        id: "coral-trout",
        name: "Wild Leopard Coral Trout",
        nameZh: "野生东星斑",
        description: "Premium reef fish, steamed or poached Cantonese style.",
        price: null,
        isMarketPrice: true,
        badge: "Must Try",
      },
      {
        id: "king-crab",
        name: "Alaskan King Crab",
        nameZh: "阿拉斯加长脚蟹",
        description: "Salted egg, steamed, or butter style — your choice.",
        price: null,
        isMarketPrice: true,
        badge: "Premium",
        variant: ["Salted Egg", "Steamed", "Butter"],
      },
      {
        id: "canadian-lobster",
        name: "Deep Fried Canadian Lobster",
        description: "Crisp-fried whole lobster, shell-on presentation.",
        price: null,
        isMarketPrice: true,
      },
      {
        id: "live-garoupa",
        name: "Live Garoupa (Steamed Cantonese)",
        nameZh: "清蒸石斑",
        description: "Steamed with light soy, ginger, and scallion.",
        price: null,
        isMarketPrice: true,
      },
      {
        id: "steamed-oysters",
        name: "Steamed Oysters with Vermicelli & Garlic",
        description: "Fresh live oysters, glass noodles, garlic oil.",
        price: null,
        isMarketPrice: true,
      },
      {
        id: "clay-pot-abalone",
        name: "Clay Pot Abalone",
        description: "Whole abalone braised in claypot with superior sauce.",
        price: null,
        isMarketPrice: true,
        badge: "Premium",
      },
      {
        id: "sea-cucumber",
        name: "Sea Cucumber (Braised)",
        description: "Slow-braised claypot style with mushrooms.",
        price: null,
        isMarketPrice: true,
      },
    ],
  },
  {
    id: "signature-mains",
    label: "Signature Mains",
    items: [
      {
        id: "village-chicken-soup",
        name: "Double-Boiled Village Chicken Soup",
        description: "Slow-cooked for hours, deeply flavourful and clear.",
        price: 48,
        isMarketPrice: false,
        badge: "Chef's Signature",
      },
      {
        id: "hunan-tiger-prawns",
        name: "Hunan-Style Baked Tiger Prawns",
        description: "Oven-baked whole prawns with bold Hunan spicing.",
        price: 45,
        isMarketPrice: false,
        badge: "Must Try",
      },
      {
        id: "fish-head-curry",
        name: "Fish Head Curry",
        description: "Bold, rich curry broth with okra and eggplant.",
        price: 52,
        isMarketPrice: false,
        badge: "Must Try",
      },
      {
        id: "grilled-stingray",
        name: "Grilled Stingray (Sambal)",
        description: "Smoky, tender, char-grilled with sambal.",
        price: 38,
        isMarketPrice: false,
      },
      {
        id: "grilled-squid",
        name: "Grilled Squid",
        description: "Char-grilled to precise tenderness.",
        price: 32,
        isMarketPrice: false,
      },
    ],
  },
  {
    id: "crab-prawns",
    label: "Crab & Prawns",
    items: [
      {
        id: "salted-egg-prawns",
        name: "Salted Egg Yolk Prawns",
        description: "Rich, creamy salted egg yolk coating.",
        price: 42,
        isMarketPrice: false,
      },
      {
        id: "butter-prawns",
        name: "Butter Prawns",
        description: "Creamy, aromatic butter sauce.",
        price: 40,
        isMarketPrice: false,
      },
      {
        id: "salted-egg-crab",
        name: "Salted Egg Yolk Crab",
        description: "Whole crab wok-tossed in salted egg yolk sauce.",
        price: 68,
        isMarketPrice: false,
      },
      {
        id: "kam-heong-crab",
        name: "Kam Heong Crab",
        description: "Fragrant, spicy dried-shrimp curry-leaf style.",
        price: 65,
        isMarketPrice: false,
      },
      {
        id: "chilli-crab",
        name: "Chilli Crab",
        description: "Classic sweet-spicy tomato chilli sauce.",
        price: 68,
        isMarketPrice: false,
      },
    ],
  },
  {
    id: "fish-shellfish",
    label: "Fish & Shellfish",
    items: [
      {
        id: "steamed-seabass",
        name: "Steamed Seabass (Superior Soy)",
        description: "Flaky seabass, ginger, soy, and scallion oil.",
        price: null,
        isMarketPrice: true,
      },
      {
        id: "steamed-tilapia",
        name: "Steamed Tilapia",
        description: "Steamed Cantonese style with ginger and soy.",
        price: null,
        isMarketPrice: true,
      },
      {
        id: "fish-fillet-sweet-sour",
        name: "Fish Fillet Sweet & Sour",
        description: "Crisp fish fillet in classic sweet and sour sauce.",
        price: 32,
        isMarketPrice: false,
      },
    ],
  },
  {
    id: "vegetables-tofu",
    label: "Vegetables & Tofu",
    items: [
      {
        id: "stir-fried-kailan",
        name: "Stir-Fried Kailan",
        description: "With garlic or belacan.",
        price: 18,
        isMarketPrice: false,
      },
      {
        id: "stir-fried-kangkong",
        name: "Stir-Fried Kangkong Belacan",
        description: "Water spinach, spicy shrimp paste.",
        price: 16,
        isMarketPrice: false,
      },
      {
        id: "braised-tofu-claypot",
        name: "Braised Tofu Claypot",
        description: "Silken tofu, mushrooms, and greens in claypot.",
        price: 22,
        isMarketPrice: false,
      },
      {
        id: "sweet-potato-leaves",
        name: "Sweet Potato Leaves",
        description: "Stir-fried with garlic or sambal.",
        price: 16,
        isMarketPrice: false,
      },
    ],
  },
  {
    id: "noodles-rice",
    label: "Noodles & Rice",
    items: [
      {
        id: "crab-fried-rice",
        name: "Crab Fried Rice",
        description: "Wok-fried rice with fresh crab meat.",
        price: 28,
        isMarketPrice: false,
      },
      {
        id: "ee-mee-seafood",
        name: "Ee Mee with Seafood",
        description: "Braised noodles topped with mixed seafood.",
        price: 30,
        isMarketPrice: false,
      },
      {
        id: "braised-ee-mee",
        name: "Braised Ee Mee",
        description: "Classic braised egg noodles.",
        price: 25,
        isMarketPrice: false,
      },
      {
        id: "steamed-white-rice",
        name: "Steamed White Rice",
        price: 2,
        isMarketPrice: false,
        description: "Steamed jasmine rice.",
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      {
        id: "birds-nest-soup",
        name: "Double-Boiled Bird's Nest Soup",
        description: "Premium bird's nest, double-boiled for clarity and depth.",
        price: 48,
        isMarketPrice: false,
        badge: "Premium",
      },
      {
        id: "mango-sago",
        name: "Chilled Mango Sago",
        description: "Sweet chilled mango cream with sago pearls.",
        price: 12,
        isMarketPrice: false,
      },
      {
        id: "fruit-platter",
        name: "Seasonal Fresh Fruit Platter",
        description: "Chef's selection of seasonal fruit.",
        price: 22,
        isMarketPrice: false,
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      {
        id: "chinese-tea",
        name: "Chinese Tea (Pu-erh / Chrysanthemum)",
        description: "Pot of traditional Chinese tea.",
        price: 5,
        isMarketPrice: false,
      },
      {
        id: "lime-juice",
        name: "Fresh Lime Juice",
        description: "Freshly squeezed lime.",
        price: 8,
        isMarketPrice: false,
      },
      {
        id: "orange-juice",
        name: "Fresh Orange Juice",
        description: "Freshly squeezed orange.",
        price: 10,
        isMarketPrice: false,
      },
      {
        id: "soft-drinks",
        name: "Soft Drinks",
        description: "Assorted canned soft drinks.",
        price: 4,
        isMarketPrice: false,
      },
    ],
  },
]

export const finestDishes = [
  {
    id: "sashimi-lobster",
    name: "Sashimi Lobster",
    nameZh: "刺身龙虾",
    description: "Served three ways — sashimi, hotpot, and fried noodles.",
  },
  {
    id: "king-crab",
    name: "Alaskan King Crab",
    nameZh: "阿拉斯加长脚蟹",
    description: "Salted egg, steamed, or butter — prepared to order.",
  },
  {
    id: "village-chicken-soup",
    name: "Double-Boiled Village Chicken Soup",
    nameZh: "炖乡下鸡汤",
    description: "Slow-cooked for hours, deeply flavourful and clear.",
  },
]
