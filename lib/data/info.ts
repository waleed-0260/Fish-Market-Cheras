export const restaurantInfo = {
  name: "Fish Market Cheras",
  nameZh: "鱼市场餐厅",
  tagline: "Pork-Free Fine Dining · Fresh Live Seafood · Authentic Cantonese Cuisine",
  address: "Lot 44500, Jalan Kuari, Kampung Cheras Baru, 56100 Kuala Lumpur",
  phone1: "+60 3-4280 6253",
  phone2: "+60 12-662 8570",
  whatsappNumber: "60126628570",
  email: "marketing@moonpalace.com.my",
  website: "moonpalace.com.my/fish-market-restaurant-cheras",
  rating: 4.3,
  reviewCount: 1056,
  priceRange: "$$$",
  hoursLunch: "11:00 AM – 3:00 PM",
  hoursDinner: "5:30 PM – 11:00 PM",
  capacity: 320,
  instagram: "https://instagram.com/fishmarketrestaurant1",
  instagramHandle: "@fishmarketrestaurant1",
  facebook: "https://facebook.com/moonpalacefishmarket",
  menuLinktree: "https://linktr.ee/moonpalacegroup",
  groupWebsite: "https://moonpalace.com.my",
}

export const whatsappReservationLink = `https://wa.me/${restaurantInfo.whatsappNumber}?text=${encodeURIComponent(
  "Hi, I'd like to make a reservation at Fish Market Cheras"
)}`

export const moonPalaceGroupRestaurants = [
  {
    name: "Moon Palace Puchong",
    description: "The group's flagship fine dining Cantonese restaurant in Puchong.",
  },
  {
    name: "Hua Yuan Seafood Cheras",
    description: "Garden-style seafood dining with banquet halls.",
  },
  {
    name: "Fish Market Cheras",
    description: "Pork-free live seafood fine dining in Kampung Cheras Baru.",
  },
  {
    name: "Ah Hua Cafe",
    description: "Casual Cantonese comfort food and coffeeshop favourites.",
  },
  {
    name: "Pun Shan Cafe",
    description: "Relaxed cafe dining with classic local dishes.",
  },
]

export const experienceSteps = [
  {
    title: "Select from the Live Tank",
    description:
      "Choose your seafood live from our tanks at the entrance — just like a real fish market.",
  },
  {
    title: "Chef Prepares to Order",
    description:
      "Our Cantonese chefs prepare your selection fresh, exactly to your preferred style.",
  },
  {
    title: "Fine Dining Presentation",
    description:
      "Enjoy refined plating and attentive service across our two dining floors and private rooms.",
  },
]

export const differentiators = [
  {
    title: "Live Tank Selection",
    description: "Pick your seafood live at the entrance, market-style, before it's prepared.",
  },
  {
    title: "Pork-Free Fine Dining",
    description: "Every dish on our menu is pork-free, suitable for Muslim guests and beyond.",
  },
  {
    title: "2-Floor Private Rooms",
    description: "Two dining floors and private rooms seating up to 320 pax for any occasion.",
  },
  {
    title: "Cantonese Craftsmanship",
    description: "Time-honoured Cantonese techniques from a kitchen that never cuts corners.",
  },
]
