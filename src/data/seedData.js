// Starter catalogue. Images point at illustrated artwork shipped with the frontend
// (/images/products/*.svg). Replace with real photos from the admin dashboard.

export const categories = [
  {
    name: "Wedding Garlands",
    slug: "wedding-garlands",
    tagline: "Kalyana Malai handcrafted for your big day",
    description:
      "Traditional South Indian wedding garlands (kalyana malai / varmala) hand-tied with fresh roses, jasmine, tuberose and arali. Made to order for muhurtham, reception and engagement ceremonies, delivered fresh on your wedding morning.",
    image: "/images/products/g-wedding-rose.svg",
    metaTitle: "Wedding Garlands Online | Fresh Kalyana Malai & Varmala",
    metaDescription:
      "Order fresh wedding garlands online – rose, jasmine and tuberose kalyana malai, varmala and reception garlands, hand-tied and delivered on your wedding day.",
    keywords: ["wedding garland online", "kalyana malai", "varmala", "marriage garland", "rose wedding garland", "reception garland"],
    order: 1,
  },
  {
    name: "Flower Garlands",
    slug: "flower-garlands",
    tagline: "Fresh malai for every welcome, prayer and celebration",
    description:
      "Fresh flower garlands for guests, functions, photo frames and festivals. Choose jasmine (malli), marigold (sevanthi), rose, tulsi and lotus garlands, strung by hand the same morning.",
    image: "/images/products/g-marigold.svg",
    metaTitle: "Fresh Flower Garlands Online | Jasmine, Rose & Marigold Malai",
    metaDescription:
      "Buy fresh flower garlands online – jasmine, rose, marigold and tulsi malai for poojas, welcome ceremonies and photo frames. Same-day hand-tied delivery.",
    keywords: ["flower garland online", "fresh malai", "jasmine garland", "marigold garland", "rose garland", "photo frame garland"],
    order: 2,
  },
  {
    name: "Flower Bouquets",
    slug: "flower-bouquets",
    tagline: "Hand-tied bouquets that say it beautifully",
    description:
      "Designer flower bouquets for birthdays, anniversaries, congratulations and get-well wishes. Fresh roses, lilies, gerberas, orchids and sunflowers wrapped by our florists with a free message card.",
    image: "/images/products/b-red-roses.svg",
    metaTitle: "Flower Bouquet Delivery | Fresh Rose & Lily Bouquets Online",
    metaDescription:
      "Send fresh flower bouquets online – red roses, lilies, orchids and sunflowers for birthdays and anniversaries. Hand-tied with a free message card and same-day delivery.",
    keywords: ["flower bouquet online", "bouquet delivery", "rose bouquet", "birthday flowers", "anniversary bouquet", "same day flower delivery"],
    order: 3,
  },
  {
    name: "Pooja & Temple Flowers",
    slug: "pooja-flowers",
    tagline: "Pure, fresh flowers for daily worship",
    description:
      "Fresh pooja flowers, lotus, tulsi and temple garlands for daily worship, Friday pooja, festivals and homams. Packed clean and delivered early morning.",
    image: "/images/products/p-pooja-basket.svg",
    metaTitle: "Pooja Flowers Online | Temple Garlands, Lotus & Tulsi Delivery",
    metaDescription:
      "Order fresh pooja flowers online – temple garlands, lotus, tulsi mala and daily flower packs delivered early morning for your home pooja.",
    keywords: ["pooja flowers online", "temple garland", "lotus flowers", "tulsi mala", "daily pooja flowers", "festival flowers"],
    order: 4,
  },
  {
    name: "Hair Flowers & Gajra",
    slug: "hair-flowers",
    tagline: "Malli poo & kanakambaram strings, fresh every morning",
    description:
      "Jasmine (malli poo / mullai) strings, gajra, kanakambaram and bridal jada flowers, tightly hand-woven for a fragrance that lasts all day.",
    image: "/images/products/h-jasmine-string.svg",
    metaTitle: "Jasmine Gajra & Malli Poo Online | Fresh Hair Flowers",
    metaDescription:
      "Buy fresh jasmine gajra, malli poo strings, kanakambaram and bridal jada flowers online. Hand-woven every morning for lasting fragrance.",
    keywords: ["malli poo online", "jasmine gajra", "hair flowers", "bridal jada", "kanakambaram", "mullai poo"],
    order: 5,
  },
];

// cat = category slug
export const products = [
  // Wedding garlands
  {
    cat: "wedding-garlands", name: "Royal Rose & Jasmine Kalyana Malai (Pair)", price: 4499, mrp: 5299, img: "g-wedding-rose",
    flowers: ["Rose", "Jasmine", "Tuberose"], occasions: ["Wedding", "Muhurtham"], color: "Red & White", size: "5 ft, pair",
    short: "A pair of thick red-rose wedding garlands layered with jasmine and finished with golden zari tassels.",
    isFeatured: true, isBestSeller: true, reviewCount: 214,
  },
  {
    cat: "wedding-garlands", name: "Blush Pink Reception Varmala (Pair)", price: 3999, mrp: 4599, img: "g-wedding-pink",
    flowers: ["Pink Rose", "Carnation", "Jasmine"], occasions: ["Reception", "Engagement"], color: "Pink & White", size: "4.5 ft, pair",
    short: "Soft pink roses and carnations woven with jasmine strands – a modern varmala for receptions and engagements.",
    isFeatured: true, reviewCount: 96,
  },
  {
    cat: "wedding-garlands", name: "Traditional Arali & Rose Thick Malai (Pair)", price: 3499, mrp: 3999, img: "g-rose-red",
    flowers: ["Arali", "Rose"], occasions: ["Wedding"], color: "Red", size: "5 ft, pair",
    short: "Dense, temple-style arali and rose garland pair, the classic look for a South Indian muhurtham.",
    reviewCount: 71,
  },
  {
    cat: "wedding-garlands", name: "Lotus & Tuberose Engagement Garland (Pair)", price: 3799, img: "g-lotus",
    flowers: ["Lotus", "Tuberose", "Rose"], occasions: ["Engagement", "Nichayathartham"], color: "Pink & Ivory", size: "4 ft, pair",
    short: "Graceful lotus-centred garlands with tuberose (sampangi) strands for your nichayathartham.",
    isBestSeller: true, reviewCount: 58,
  },

  // Flower garlands
  {
    cat: "flower-garlands", name: "Pure Jasmine Malli Garland", price: 699, mrp: 799, img: "g-jasmine",
    flowers: ["Jasmine"], occasions: ["Pooja", "Welcome", "Festival"], color: "White", size: "3 ft",
    short: "Fragrant Madurai malli strung tight into a pure white garland for poojas and welcomes.",
    isFeatured: true, isBestSeller: true, reviewCount: 188,
  },
  {
    cat: "flower-garlands", name: "Marigold Sevanthi Festival Garland", price: 349, img: "g-marigold",
    flowers: ["Marigold"], occasions: ["Festival", "Pooja", "Housewarming"], color: "Orange & Yellow", size: "3 ft",
    short: "Bright orange-and-yellow marigold garland for doorways, festivals and griha pravesam.",
    isBestSeller: true, reviewCount: 142,
  },
  {
    cat: "flower-garlands", name: "Red Rose Welcome Garland", price: 599, img: "g-rose-red",
    flowers: ["Rose"], occasions: ["Welcome", "Felicitation", "Retirement"], color: "Red", size: "3 ft",
    short: "Classic red rose garland to honour chief guests, teachers and elders.",
    reviewCount: 87,
  },
  {
    cat: "flower-garlands", name: "Photo Frame Rose & Jasmine Garland", price: 299, img: "g-photo",
    flowers: ["Rose", "Jasmine"], occasions: ["Pooja", "Remembrance"], color: "Red & White", size: "1.5 ft",
    short: "Slim, elegant garland sized for deity and family photo frames.",
    reviewCount: 120,
  },

  // Bouquets
  {
    cat: "flower-bouquets", name: "Forever Red – 20 Rose Bouquet", price: 1199, mrp: 1399, img: "b-red-roses",
    flowers: ["Rose"], occasions: ["Anniversary", "Love", "Birthday"], color: "Red", size: "20 stems",
    short: "Twenty long-stem red roses hand-tied with seasonal fillers in premium wrap.",
    isFeatured: true, isBestSeller: true, reviewCount: 302,
  },
  {
    cat: "flower-bouquets", name: "Sunshine Sunflower Bouquet", price: 1099, img: "b-sunflower",
    flowers: ["Sunflower", "Daisy"], occasions: ["Birthday", "Congratulations", "Get Well"], color: "Yellow", size: "6 stems",
    short: "Cheerful sunflowers and daisies to brighten someone's day.",
    isFeatured: true, reviewCount: 77,
  },
  {
    cat: "flower-bouquets", name: "Pink Lily Elegance Bouquet", price: 1499, img: "b-pink-lily",
    flowers: ["Oriental Lily", "Rose"], occasions: ["Anniversary", "Mother's Day", "Thank You"], color: "Pink", size: "4 lily stems",
    short: "Fragrant oriental lilies with pink roses – timeless and elegant.",
    reviewCount: 64,
  },
  {
    cat: "flower-bouquets", name: "Purple Orchid Luxe Bouquet", price: 1899, mrp: 2199, img: "b-orchid",
    flowers: ["Orchid"], occasions: ["Corporate", "Congratulations", "Anniversary"], color: "Purple", size: "8 stems",
    short: "Exotic purple dendrobium orchids in a sleek luxe wrap.",
    isFeatured: true, reviewCount: 41,
  },
  {
    cat: "flower-bouquets", name: "Mixed Gerbera Joy Bouquet", price: 899, img: "b-mixed",
    flowers: ["Gerbera", "Carnation"], occasions: ["Birthday", "Friendship"], color: "Mixed", size: "12 stems",
    short: "A colourful burst of gerberas and carnations – pure happiness in a bunch.",
    isBestSeller: true, reviewCount: 133,
  },

  // Pooja
  {
    cat: "pooja-flowers", name: "Daily Pooja Flower Pack", price: 149, img: "p-pooja-basket",
    flowers: ["Rose", "Marigold", "Jasmine", "Arali"], occasions: ["Pooja"], color: "Mixed", size: "250 g",
    short: "A fresh mix of loose flowers for your daily home pooja, packed clean.",
    isBestSeller: true, reviewCount: 410,
  },
  {
    cat: "pooja-flowers", name: "Fresh Pink Lotus (5 Flowers)", price: 249, img: "p-lotus",
    flowers: ["Lotus"], occasions: ["Pooja", "Festival", "Lakshmi Pooja"], color: "Pink", size: "5 flowers",
    short: "Fresh pink lotus flowers – the favourite offering for Goddess Lakshmi.",
    isFeatured: true, reviewCount: 95,
  },
  {
    cat: "pooja-flowers", name: "Sacred Tulsi Mala", price: 199, img: "g-tulsi",
    flowers: ["Tulsi"], occasions: ["Pooja", "Ekadasi", "Perumal Temple"], color: "Green", size: "2.5 ft",
    short: "Hand-strung fresh tulsi (holy basil) mala for Perumal and Krishna worship.",
    reviewCount: 66,
  },

  // Hair flowers
  {
    cat: "hair-flowers", name: "Madurai Malli Poo String (1 Muzham)", price: 79, img: "h-jasmine-string",
    flowers: ["Jasmine"], occasions: ["Daily Wear", "Festival"], color: "White", size: "1 muzham",
    short: "Tightly woven Madurai malli poo – the fragrance you know and love.",
    isBestSeller: true, isFeatured: true, reviewCount: 520,
  },
  {
    cat: "hair-flowers", name: "Kanakambaram & Jasmine Combo String", price: 99, img: "h-kanakambaram",
    flowers: ["Kanakambaram", "Jasmine"], occasions: ["Festival", "Pooja"], color: "Orange & White", size: "1 muzham",
    short: "Saffron kanakambaram alternated with jasmine buds – festive and traditional.",
    reviewCount: 143,
  },
  {
    cat: "hair-flowers", name: "Bridal Jada Poo Set", price: 2499, mrp: 2899, img: "h-bridal-jada",
    flowers: ["Jasmine", "Rose"], occasions: ["Wedding", "Seemantham"], color: "White & Red", size: "Full set",
    short: "Full-length bridal jada with jasmine and rose detailing, custom-fitted to the bride's braid.",
    isFeatured: true, reviewCount: 39,
  },
];

export function describe(p, catName) {
  return [
    p.short,
    `Every ${p.name} is prepared fresh by the florists at Sri Manikandan Petals World on the day of delivery, using hand-picked ${p.flowers.join(", ").toLowerCase()} sourced from trusted local growers.`,
    `Ideal for ${p.occasions.join(", ").toLowerCase()}. Size: ${p.size}. Colour: ${p.color}.`,
    `Care tip: keep the ${catName.toLowerCase().includes("bouquet") ? "bouquet in cool water away from direct sunlight and trim the stems every two days" : "flowers in a cool place, lightly sprinkle water and wrap in a damp cloth to keep them fresh longer"}.`,
  ].join("\n\n");
}
