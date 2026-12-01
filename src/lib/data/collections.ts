import type { Collection, Product } from "@/lib/types";

const inCol = (slug: string) => (p: Product) => p.collections.includes(slug);
const cat = (c: string) => (p: Product) => p.category === c;

export const COLLECTIONS: Collection[] = [
  { slug: "all", title: "All Jewellery", description: "Every piece of 925 sterling silver and natural gemstone jewellery we make.", match: () => true },
  { slug: "bestsellers", title: "Bestsellers", description: "The pieces our customers reorder, gift and rave about most.", match: (p) => p.popularity > 600 },
  { slug: "new-arrivals", title: "New Arrivals", description: "Just landed: the newest designs from the Kanak studio.", match: (p) => Date.parse(p.createdAt) > Date.UTC(2026, 8, 1) },

  // Product types
  { slug: "rings", title: "Silver Rings", description: "Solitaires, bands, gemstone cocktail rings and couple rings in 925 silver.", match: cat("rings") },
  { slug: "earrings", title: "Silver Earrings", description: "Studs, hoops, danglers and jhumkas for every mood.", match: cat("earrings") },
  { slug: "pendants", title: "Pendants & Necklaces", description: "Gemstone pendants, lockets and everyday charms, each with a free chain.", match: cat("pendants") },
  { slug: "bracelets", title: "Silver Bracelets", description: "Tennis bracelets, charm chains and men's links.", match: cat("bracelets") },
  { slug: "bangles", title: "Bangles & Kadas", description: "Gemstone kadas and modern cuffs.", match: cat("bangles") },
  { slug: "anklets", title: "Silver Anklets", description: "Payals and dainty chains for your ankles.", match: cat("anklets") },
  { slug: "chains", title: "Silver Chains", description: "Box, rope and curb chains for him and her.", match: cat("chains") },
  { slug: "sets", title: "Jewellery Sets", description: "Coordinated sets, gift-boxed and ready to give.", match: cat("sets") },
  { slug: "mangalsutras", title: "Mangalsutras", description: "Modern mangalsutras for everyday wear.", match: cat("mangalsutras") },
  { slug: "nose-pins", title: "Nose Pins", description: "Tiny sparkle, big impact.", match: cat("nose-pins") },
  { slug: "toe-rings", title: "Toe Rings", description: "Traditional bichhiya in 925 silver.", match: cat("toe-rings") },

  // Audience
  { slug: "women", title: "Jewellery for Women", description: "Designs for her, for every day and every occasion.", match: (p) => p.gender === "women" || p.gender === "unisex" },
  { slug: "men", title: "Men's Silver Jewellery", description: "Chains, signets and bracelets, made heavier and bolder.", match: (p) => p.gender === "men" || p.gender === "unisex" },
  { slug: "kids", title: "Jewellery for Kids", description: "Hypoallergenic and safe for little ones.", match: (p) => p.gender === "kids" },

  // Gemstone and theme
  { slug: "gemstone", title: "Natural Gemstone Jewellery", description: "Certified natural gemstones set in 925 sterling silver.", match: (p) => p.badges.includes("Natural Gemstone") },
  { slug: "evil-eye", title: "Evil Eye Jewellery", description: "Nazar charms for protection and good luck.", match: (p) => p.themes.includes("Evil Eye") },
  { slug: "personalised", title: "Personalised Jewellery", description: "Engrave a name, a date or a secret.", match: inCol("personalised") },
  { slug: "couple-rings", title: "Couple Rings", description: "Matching promise rings for two.", match: (p) => p.style === "Couples" },

  // Price gifting
  { slug: "under-999", title: "Gifts Under ₹999", description: "Little gifts with big sparkle.", match: (p) => p.price < 1000 },
  { slug: "under-1499", title: "Gifts Under ₹1,499", description: "Thoughtful gifts, easy on the wallet.", match: (p) => p.price < 1500 },
  { slug: "under-1999", title: "Gifts Under ₹1,999", description: "Our most-gifted price band.", match: (p) => p.price < 2000 },
  { slug: "under-2999", title: "Gifts Under ₹2,999", description: "Gemstone gifts that feel special.", match: (p) => p.price < 3000 },
  { slug: "premium", title: "Premium Gifts Above ₹3,999", description: "Statement pieces for milestone moments.", match: (p) => p.price >= 4000 },

  // Occasions
  { slug: "wedding", title: "Wedding Jewellery", description: "For the bride, the bridesmaids and everyone dancing at the sangeet.", match: (p) => p.occasions.includes("Wedding") },
  { slug: "anniversary", title: "Anniversary Gifts", description: "Celebrate every year together.", match: (p) => p.occasions.includes("Anniversary") },
  { slug: "birthday", title: "Birthday Gifts", description: "Make their day sparkle.", match: (p) => p.occasions.includes("Birthday") },
  { slug: "festive", title: "Festive Edit", description: "Jhumkas, kadas and temple jewellery for the festive season.", match: (p) => p.occasions.includes("Festive") },
  { slug: "office", title: "Office Wear", description: "Minimal pieces that work from 9 to 9.", match: (p) => p.occasions.includes("Office") || p.occasions.includes("Everyday") },
  { slug: "gifts-for-her", title: "Gifts for Her", description: "For your wife, mother, sister and best friend.", match: (p) => p.gender === "women" },
  { slug: "gifts-for-him", title: "Gifts for Him", description: "Bold silver for the men in your life.", match: (p) => p.gender === "men" },

  // Signature collections
  { slug: "navratna-edit", title: "The Navratna Edit", description: "Nine planets, nine stones. Our gemstone signature collection.", match: inCol("navratna-edit"), tone: "#2D1B4E" },
  { slug: "lotus-garden", title: "Lotus Garden", description: "Petals, butterflies and blooms in silver and gemstone.", match: inCol("lotus-garden"), tone: "#7A2F4B" },
  { slug: "celestial", title: "Celestial", description: "Moons and stars, with moonstone glow.", match: inCol("celestial"), tone: "#14233F" },
  { slug: "monsoon-pearls", title: "Monsoon Pearls", description: "Freshwater pearls with a rainy-day glow.", match: inCol("monsoon-pearls"), tone: "#3E5560" },
  { slug: "heirloom", title: "Heirloom", description: "Temple-inspired, oxidised and gold-toned treasures.", match: inCol("heirloom"), tone: "#5A3A14" },
  { slug: "love-notes", title: "Love Notes", description: "Hearts, infinity loops and promises.", match: inCol("love-notes"), tone: "#8A1C3A" },
  { slug: "protection-charms", title: "Protection Charms", description: "Evil eyes and lucky charms to keep you safe.", match: inCol("protection-charms"), tone: "#173E7A" },
  { slug: "kanak-classics", title: "Kanak Classics", description: "Timeless essentials that never leave your jewellery box.", match: inCol("kanak-classics"), tone: "#1E2A3A" },
  { slug: "for-him", title: "For Him", description: "Signets, chains and curb links.", match: inCol("for-him"), tone: "#222222" },
  { slug: "little-ones", title: "Little Ones", description: "Gentle, safe jewellery for kids.", match: inCol("little-ones"), tone: "#4C6B8A" },
];

export const SIGNATURE_COLLECTIONS = [
  "navratna-edit",
  "lotus-garden",
  "celestial",
  "monsoon-pearls",
  "heirloom",
  "love-notes",
  "protection-charms",
  "kanak-classics",
];

export function getCollectionDef(slug: string) {
  return COLLECTIONS.find((c) => c.slug === slug);
}
