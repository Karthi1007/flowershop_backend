// Starter catalogue for Singapore (prices in SGD). Images point at illustrated artwork shipped
// with the frontend (/images/products/*.svg). Replace with real photos from the admin dashboard.

export const categories = [
  {
    name: "Wedding Garlands",
    slug: "wedding-garlands",
    tagline: "Kalyana malai hand-tied in Little India for your big day",
    description:
      "Traditional South Indian wedding garlands (kalyana malai / varmala) hand-tied with fresh roses, jasmine, tuberose and lotus. Made to order for temple muhurthams, void deck weddings, hotel receptions and engagements, and delivered fresh across Singapore on your wedding morning.",
    image: "/images/products/g-wedding-rose.svg",
    metaTitle: "Wedding Garlands Singapore | Fresh Kalyana Malai & Varmala",
    metaDescription:
      "Order fresh wedding garlands in Singapore – rose, jasmine and tuberose kalyana malai and varmala, hand-tied in Little India and delivered on your wedding day.",
    keywords: ["wedding garland Singapore", "kalyana malai Singapore", "varmala Singapore", "Indian wedding garland", "marriage garland Little India", "reception garland"],
    order: 1,
  },
  {
    name: "Flower Garlands",
    slug: "flower-garlands",
    tagline: "Fresh malai for every welcome, prayer and celebration",
    description:
      "Fresh flower garlands for guests of honour, functions, photo frames and festivals. Choose jasmine (malli), marigold (sevanthi), rose, tulsi and lotus garlands, strung by hand in Little India the same morning and delivered islandwide.",
    image: "/images/products/g-marigold.svg",
    metaTitle: "Flower Garlands Singapore | Jasmine, Rose & Marigold Malai",
    metaDescription:
      "Buy fresh flower garlands in Singapore – jasmine, rose, marigold and tulsi malai for poojas, welcomes and photo frames. Hand-strung in Little India, same-day delivery.",
    keywords: ["flower garland Singapore", "jasmine garland Little India", "marigold garland Singapore", "rose garland", "photo frame garland", "welcome garland"],
    order: 2,
  },
  {
    name: "Flower Bouquets",
    slug: "flower-bouquets",
    tagline: "Hand-tied bouquets that say it beautifully",
    description:
      "Designer flower bouquets for birthdays, anniversaries, ROM solemnisations, graduations and get-well wishes. Fresh roses, lilies, gerberas, sunflowers and Singapore orchids wrapped by our florists with a free message card and same-day islandwide delivery.",
    image: "/images/products/b-red-roses.svg",
    metaTitle: "Flower Bouquet Delivery Singapore | Roses, Orchids & Graduation Bouquets",
    metaDescription:
      "Send fresh flower bouquets in Singapore – red roses, orchids, ROM and graduation bouquets. Hand-tied with a free message card and same-day islandwide delivery.",
    keywords: ["flower bouquet Singapore", "bouquet delivery Singapore", "ROM bouquet", "graduation bouquet Singapore", "rose bouquet Singapore", "same day flower delivery Singapore"],
    order: 3,
  },
  {
    name: "Pooja & Temple Flowers",
    slug: "pooja-flowers",
    tagline: "Pure, fresh flowers for worship and festivals",
    description:
      "Fresh pooja flowers, lotus, tulsi mala and temple garlands for daily worship, Friday pooja, Deepavali, Thaipusam, Pongal and homams. Packed clean and delivered early in the morning, anywhere in Singapore.",
    image: "/images/products/p-pooja-basket.svg",
    metaTitle: "Pooja Flowers Singapore | Temple Garlands, Lotus, Deepavali & Thaipusam",
    metaDescription:
      "Order fresh pooja flowers in Singapore – temple garlands, lotus, tulsi mala, Thaipusam garlands and Deepavali thoranam, delivered early morning islandwide.",
    keywords: ["pooja flowers Singapore", "temple garland Singapore", "Thaipusam garland", "Deepavali flowers Singapore", "lotus flowers Singapore", "tulsi mala"],
    order: 4,
  },
  {
    name: "Hair Flowers & Gajra",
    slug: "hair-flowers",
    tagline: "Malli poo & kanakambaram strings, fresh every morning",
    description:
      "Jasmine (malli poo / mullai) strings, gajra, kanakambaram and bridal jada flowers, tightly hand-woven in Little India for a fragrance that lasts through Singapore’s warm days.",
    image: "/images/products/h-jasmine-string.svg",
    metaTitle: "Malli Poo & Jasmine Gajra Singapore | Fresh Hair Flowers",
    metaDescription:
      "Buy fresh jasmine gajra, malli poo strings, kanakambaram and bridal jada in Singapore. Hand-woven every morning in Little India.",
    keywords: ["malli poo Singapore", "jasmine gajra Singapore", "hair flowers", "bridal jada Singapore", "kanakambaram", "mullai poo"],
    order: 5,
  },
];

// cat = category slug. Prices in SGD.
export const products = [
  // Wedding garlands
  {
    cat: "wedding-garlands", name: "Royal Rose & Jasmine Kalyana Malai (Pair)", price: 168, mrp: 198, img: "g-wedding-rose",
    flowers: ["Rose", "Jasmine", "Tuberose"], occasions: ["Wedding", "Muhurtham"], color: "Red & White", size: "5 ft, pair",
    short: "A pair of thick red-rose wedding garlands layered with jasmine and finished with golden zari tassels.",
    isFeatured: true, isBestSeller: true,
  },
  {
    cat: "wedding-garlands", name: "Blush Pink Reception Varmala (Pair)", price: 148, mrp: 175, img: "g-wedding-pink",
    flowers: ["Pink Rose", "Carnation", "Jasmine"], occasions: ["Reception", "Engagement"], color: "Pink & White", size: "4.5 ft, pair",
    short: "Soft pink roses and carnations woven with jasmine strands – a modern varmala for hotel receptions and engagements.",
    isFeatured: true,
  },
  {
    cat: "wedding-garlands", name: "Traditional Arali & Rose Thick Malai (Pair)", price: 128, mrp: 148, img: "g-rose-red",
    flowers: ["Arali", "Rose"], occasions: ["Wedding", "Void Deck Wedding"], color: "Red", size: "5 ft, pair",
    short: "Dense, temple-style arali and rose garland pair – the classic look for a South Indian muhurtham.",
  },
  {
    cat: "wedding-garlands", name: "Lotus & Tuberose Engagement Garland (Pair)", price: 138, img: "g-lotus",
    flowers: ["Lotus", "Tuberose", "Rose"], occasions: ["Engagement", "Nichayathartham"], color: "Pink & Ivory", size: "4 ft, pair",
    short: "Graceful lotus-centred garlands with tuberose (sampangi) strands for your nichayathartham.",
    isBestSeller: true,
  },

  // Flower garlands
  {
    cat: "flower-garlands", name: "Pure Jasmine Malli Garland", price: 28, mrp: 32, img: "g-jasmine",
    flowers: ["Jasmine"], occasions: ["Pooja", "Welcome", "Festival"], color: "White", size: "3 ft",
    short: "Fragrant malli strung tight into a pure white garland for poojas and welcomes.",
    isFeatured: true, isBestSeller: true,
  },
  {
    cat: "flower-garlands", name: "Marigold Sevanthi Festival Garland", price: 15, img: "g-marigold",
    flowers: ["Marigold"], occasions: ["Festival", "Pongal", "Housewarming"], color: "Orange & Yellow", size: "3 ft",
    short: "Bright orange-and-yellow marigold garland for doorways, Pongal and griha pravesam.",
    isBestSeller: true,
  },
  {
    cat: "flower-garlands", name: "Red Rose Welcome Garland", price: 25, img: "g-rose-red",
    flowers: ["Rose"], occasions: ["Welcome", "Felicitation", "Retirement"], color: "Red", size: "3 ft",
    short: "Classic red rose garland to honour chief guests, teachers and elders.",
  },
  {
    cat: "flower-garlands", name: "Photo Frame Rose & Jasmine Garland", price: 12, img: "g-photo",
    flowers: ["Rose", "Jasmine"], occasions: ["Pooja", "Remembrance"], color: "Red & White", size: "1.5 ft",
    short: "Slim, elegant garland sized for deity and family photo frames.",
  },

  // Bouquets
  {
    cat: "flower-bouquets", name: "Forever Red – 20 Rose Bouquet", price: 79, mrp: 95, img: "b-red-roses",
    flowers: ["Rose"], occasions: ["Anniversary", "Valentine's Day", "Birthday"], color: "Red", size: "20 stems",
    short: "Twenty long-stem red roses hand-tied with seasonal fillers in premium wrap.",
    isFeatured: true, isBestSeller: true,
  },
  {
    cat: "flower-bouquets", name: "Vanda Miss Joaquim Orchid Bouquet", price: 108, mrp: 128, img: "b-vanda",
    flowers: ["Vanda Orchid"], occasions: ["Congratulations", "Corporate", "Chinese New Year"], color: "Violet Pink", size: "10 stems",
    short: "A tribute to Singapore’s national flower – violet-pink vanda orchids in an elegant hand-tied bouquet.",
    isFeatured: true,
  },
  {
    cat: "flower-bouquets", name: "Pastel ROM Solemnisation Bouquet", price: 128, img: "b-rom",
    flowers: ["White Rose", "Blush Rose", "Jasmine"], occasions: ["ROM", "Wedding", "Engagement"], color: "White & Blush", size: "Bridal posy",
    short: "A soft white-and-blush bridal posy made for your ROM solemnisation photos.",
    isFeatured: true,
  },
  {
    cat: "flower-bouquets", name: "Sunshine Sunflower Graduation Bouquet", price: 65, img: "b-sunflower",
    flowers: ["Sunflower", "Daisy"], occasions: ["Graduation", "Congratulations", "Get Well"], color: "Yellow", size: "6 stems",
    short: "Cheerful sunflowers and daisies – a favourite for convocation day and big wins.",
    isBestSeller: true,
  },
  {
    cat: "flower-bouquets", name: "Pink Lily Elegance Bouquet", price: 88, img: "b-pink-lily",
    flowers: ["Oriental Lily", "Rose"], occasions: ["Anniversary", "Mother's Day", "Thank You"], color: "Pink", size: "4 lily stems",
    short: "Fragrant oriental lilies with pink roses – timeless and elegant.",
  },
  {
    cat: "flower-bouquets", name: "Purple Orchid Luxe Bouquet", price: 98, mrp: 118, img: "b-orchid",
    flowers: ["Orchid"], occasions: ["Corporate", "Chinese New Year", "Anniversary"], color: "Purple", size: "8 stems",
    short: "Exotic purple dendrobium orchids in a sleek luxe wrap.",
  },
  {
    cat: "flower-bouquets", name: "Mixed Gerbera Joy Bouquet", price: 55, img: "b-mixed",
    flowers: ["Gerbera", "Carnation"], occasions: ["Birthday", "Graduation", "Friendship"], color: "Mixed", size: "12 stems",
    short: "A colourful burst of gerberas and carnations – pure happiness in a bunch.",
  },

  // Pooja & festival
  {
    cat: "pooja-flowers", name: "Daily Pooja Flower Pack", price: 6, img: "p-pooja-basket",
    flowers: ["Rose", "Marigold", "Jasmine", "Arali"], occasions: ["Pooja"], color: "Mixed", size: "250 g",
    short: "A fresh mix of loose flowers for your daily home pooja, packed clean.",
    isBestSeller: true,
  },
  {
    cat: "pooja-flowers", name: "Fresh Pink Lotus (5 Flowers)", price: 15, img: "p-lotus",
    flowers: ["Lotus"], occasions: ["Pooja", "Deepavali", "Lakshmi Pooja"], color: "Pink", size: "5 flowers",
    short: "Fresh pink lotus flowers – the favourite offering for Goddess Lakshmi.",
    isFeatured: true,
  },
  {
    cat: "pooja-flowers", name: "Sacred Tulsi Mala", price: 10, img: "g-tulsi",
    flowers: ["Tulsi"], occasions: ["Pooja", "Ekadasi", "Perumal Temple"], color: "Green", size: "2.5 ft",
    short: "Hand-strung fresh tulsi (holy basil) mala for Perumal and Krishna worship.",
  },
  {
    cat: "pooja-flowers", name: "Thaipusam Kavadi Garland", price: 35, img: "g-thaipusam",
    flowers: ["Marigold", "Rose", "Jasmine"], occasions: ["Thaipusam", "Pooja"], color: "Saffron & Red", size: "4 ft",
    short: "A saffron marigold, rose and jasmine garland for adorning kavadi and paal kudam on Thaipusam.",
    isFeatured: true,
  },
  {
    cat: "pooja-flowers", name: "Deepavali Marigold & Mango Leaf Thoranam", price: 45, img: "t-thoranam",
    flowers: ["Marigold", "Mango Leaf"], occasions: ["Deepavali", "Pongal", "Housewarming"], color: "Orange & Green", size: "5 ft doorway",
    short: "A festive doorway thoranam of marigold strands and mango leaves to welcome Deepavali guests.",
    isBestSeller: true,
  },

  // Hair flowers
  {
    cat: "hair-flowers", name: "Madurai Malli Poo String (1 Muzham)", price: 4, img: "h-jasmine-string",
    flowers: ["Jasmine"], occasions: ["Daily Wear", "Festival"], color: "White", size: "1 muzham",
    short: "Tightly woven Madurai malli poo – the fragrance you know and love.",
    isBestSeller: true, isFeatured: true,
  },
  {
    cat: "hair-flowers", name: "Kanakambaram & Jasmine Combo String", price: 5, img: "h-kanakambaram",
    flowers: ["Kanakambaram", "Jasmine"], occasions: ["Festival", "Pooja", "Deepavali"], color: "Orange & White", size: "1 muzham",
    short: "Saffron kanakambaram alternated with jasmine buds – festive and traditional.",
  },
  {
    cat: "hair-flowers", name: "Bridal Jada Poo Set", price: 98, mrp: 118, img: "h-bridal-jada",
    flowers: ["Jasmine", "Rose"], occasions: ["Wedding", "Seemantham"], color: "White & Red", size: "Full set",
    short: "Full-length bridal jada with jasmine and rose detailing, custom-fitted to the bride’s braid.",
    isFeatured: true,
  },
];

export function describe(p, catName) {
  return [
    p.short,
    `Every ${p.name} is prepared fresh by the florists at Sri Manikandan Petals World in Little India on the day of delivery, using hand-picked ${p.flowers.join(", ").toLowerCase()}.`,
    `Ideal for ${p.occasions.join(", ").toLowerCase()}. Size: ${p.size}. Colour: ${p.color}. Same-day delivery across Singapore.`,
    `Care tip: ${catName.toLowerCase().includes("bouquet") ? "keep the bouquet in cool water in an air-conditioned room, away from direct sun, and trim the stems every two days" : "Singapore’s heat is hard on fresh flowers – wrap them in a damp cloth and keep them in an air-conditioned room or the lower shelf of the fridge"}.`,
  ].join("\n\n");
}
