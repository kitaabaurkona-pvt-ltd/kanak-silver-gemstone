export const SITE = {
  name: "Kanak Silver & Gemstone",
  short: "Kanak",
  tagline: "925 Sterling Silver & Natural Gemstone Jewellery",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "care@kanaksilver.com",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
  address: "Kanak Silver & Gemstone, Johari Bazaar, Jaipur, Rajasthan 302003",
  freeShippingAbove: 999,
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
    pinterest: "https://pinterest.com/",
  },
};

export const ANNOUNCEMENTS = [
  { text: "First order? Get flat 15% off with code KANAK15", href: "/collections/bestsellers" },
  { text: "Free shipping on orders above ₹999 · Cash on Delivery available", href: "/collections/new-arrivals" },
  { text: "30-day easy returns, no questions asked", href: "/policies/returns" },
];

export const COUPONS = [
  { code: "KANAK15", title: "Flat 15% off", detail: "On your first order. No minimum cart value.", type: "percent" as const, value: 15, min: 0 },
  { code: "SPARKLE500", title: "Flat ₹500 off", detail: "On orders above ₹3,499.", type: "flat" as const, value: 500, min: 3499 },
  { code: "GEM20", title: "20% off", detail: "On orders above ₹4,999.", type: "percent" as const, value: 20, min: 4999 },
];

export type NavColumn = { title: string; links: { label: string; href: string }[] };
export type NavItem = { label: string; href: string; columns?: NavColumn[]; feature?: { title: string; href: string; caption: string } };

const priceCol = (base: string): NavColumn => ({
  title: "Shop by Price",
  links: [
    { label: "Under ₹999", href: `/collections/${base}?price=0-999` },
    { label: "₹1,000 – ₹1,999", href: `/collections/${base}?price=1000-1999` },
    { label: "₹2,000 – ₹2,999", href: `/collections/${base}?price=2000-2999` },
    { label: "Above ₹3,000", href: `/collections/${base}?price=3000-99999` },
  ],
});

export const NAV: NavItem[] = [
  {
    label: "Rings",
    href: "/collections/rings",
    columns: [
      { title: "Shop by Style", links: ["Solitaire", "Classic", "Everyday", "Statement", "Couples"].map((s) => ({ label: s, href: `/collections/rings?style=${s}` })) },
      { title: "Shop by Gemstone", links: ["Zircon", "Emerald", "Ruby", "Sapphire", "Amethyst", "Moonstone"].map((g) => ({ label: g, href: `/collections/rings?gemstone=${encodeURIComponent(g)}` })) },
      priceCol("rings"),
      { title: "More", links: [{ label: "Couple Rings", href: "/collections/couple-rings" }, { label: "Men's Rings", href: "/collections/men?type=rings" }, { label: "Toe Rings", href: "/collections/toe-rings" }] },
    ],
    feature: { title: "The Navratna Edit", href: "/collections/navratna-edit", caption: "Nine stones, nine planets" },
  },
  {
    label: "Earrings",
    href: "/collections/earrings",
    columns: [
      { title: "Shop by Style", links: ["Studs", "Hoops", "Danglers", "Jhumkis"].map((s) => ({ label: s, href: `/collections/earrings?style=${s}` })) },
      { title: "Shop by Gemstone", links: ["Zircon", "Pearl", "Emerald", "Ruby", "Blue Topaz"].map((g) => ({ label: g, href: `/collections/earrings?gemstone=${encodeURIComponent(g)}` })) },
      priceCol("earrings"),
      { title: "More", links: [{ label: "Nose Pins", href: "/collections/nose-pins" }, { label: "Kids Earrings", href: "/collections/kids" }] },
    ],
    feature: { title: "Monsoon Pearls", href: "/collections/monsoon-pearls", caption: "Freshwater pearl drops" },
  },
  {
    label: "Necklaces",
    href: "/collections/pendants",
    columns: [
      { title: "Product Type", links: [{ label: "Pendants", href: "/collections/pendants" }, { label: "Chains", href: "/collections/chains" }, { label: "Mangalsutras", href: "/collections/mangalsutras" }, { label: "Jewellery Sets", href: "/collections/sets" }] },
      { title: "Shop by Style", links: ["Basic", "Locket", "Layered", "Statement", "Everyday"].map((s) => ({ label: s, href: `/collections/pendants?style=${s}` })) },
      priceCol("pendants"),
    ],
    feature: { title: "Celestial", href: "/collections/celestial", caption: "Moonstone crescents" },
  },
  {
    label: "Bracelets",
    href: "/collections/bracelets",
    columns: [
      { title: "Product Type", links: [{ label: "Bracelets", href: "/collections/bracelets" }, { label: "Bangles & Kadas", href: "/collections/bangles" }, { label: "Anklets", href: "/collections/anklets" }] },
      { title: "Shop by Style", links: ["Chains", "Charms", "Layered", "Cuffs", "Bangles"].map((s) => ({ label: s, href: `/collections/bracelets?style=${s}` })) },
      priceCol("bracelets"),
    ],
  },
  {
    label: "Gemstones",
    href: "/collections/gemstone",
    columns: [
      { title: "Precious", links: ["Emerald", "Ruby", "Sapphire"].map((g) => ({ label: g, href: `/collections/gemstone?gemstone=${g}` })) },
      { title: "Semi-precious", links: ["Amethyst", "Garnet", "Blue Topaz", "Citrine", "Moonstone", "Opal"].map((g) => ({ label: g, href: `/collections/gemstone?gemstone=${encodeURIComponent(g)}` })) },
      { title: "Organic", links: [{ label: "Pearl", href: "/collections/monsoon-pearls" }] },
      { title: "Learn", links: [{ label: "Gemstone Guide", href: "/pages/gemstone-guide" }, { label: "Certification", href: "/pages/certification" }] },
    ],
    feature: { title: "Natural Gemstones", href: "/collections/gemstone", caption: "Lab-certified, ethically sourced" },
  },
  {
    label: "Gifting",
    href: "/pages/gift-store",
    columns: [
      { title: "Shop by Recipient", links: [{ label: "For Her", href: "/collections/gifts-for-her" }, { label: "For Him", href: "/collections/gifts-for-him" }, { label: "For Kids", href: "/collections/kids" }, { label: "For Couples", href: "/collections/couple-rings" }] },
      { title: "Shop by Occasion", links: [{ label: "Birthday", href: "/collections/birthday" }, { label: "Anniversary", href: "/collections/anniversary" }, { label: "Wedding", href: "/collections/wedding" }, { label: "Festive", href: "/collections/festive" }] },
      { title: "Shop by Price", links: [{ label: "Under ₹999", href: "/collections/under-999" }, { label: "Under ₹1,999", href: "/collections/under-1999" }, { label: "Under ₹2,999", href: "/collections/under-2999" }, { label: "Premium Gifts", href: "/collections/premium" }] },
      { title: "More", links: [{ label: "Gift Cards", href: "/pages/gift-cards" }, { label: "Personalised", href: "/collections/personalised" }] },
    ],
  },
  { label: "Collections", href: "/pages/collections" },
  { label: "Men", href: "/collections/men" },
];

export const SEARCH_CHIPS = ["Rings", "Evil Eye", "Pendants", "Emerald", "Gifts for Her", "Jhumkas", "Pearl"];
