import Link from "next/link";
import { BadgeCheck, Gem, RefreshCcw, ShieldCheck, Sparkles, Truck, Star, Quote, MapPin } from "lucide-react";
import ProductArt from "@/components/product/ProductArt";
import { GEM_COLORS } from "@/lib/data/products";
import { getCollectionDef, SIGNATURE_COLLECTIONS } from "@/lib/data/collections";
import type { Category, Gemstone, Metal, Motif } from "@/lib/types";

type Art = { category: Category; motif: Motif; metal: Metal; gemColor: string; gemstone: string };

const CATS: { label: string; href: string; art: Art }[] = [
  { label: "Rings", href: "/collections/rings", art: { category: "rings", motif: "solitaire", metal: "Sterling Silver", gemColor: GEM_COLORS.Zircon, gemstone: "Zircon" } },
  { label: "Earrings", href: "/collections/earrings", art: { category: "earrings", motif: "drop", metal: "Sterling Silver", gemColor: GEM_COLORS.Pearl, gemstone: "Pearl" } },
  { label: "Pendants", href: "/collections/pendants", art: { category: "pendants", motif: "heart", metal: "Rose Gold Plated", gemColor: GEM_COLORS.Ruby, gemstone: "Ruby" } },
  { label: "Bracelets", href: "/collections/bracelets", art: { category: "bracelets", motif: "tennis", metal: "Sterling Silver", gemColor: GEM_COLORS.Sapphire, gemstone: "Sapphire" } },
  { label: "Anklets", href: "/collections/anklets", art: { category: "anklets", motif: "beads", metal: "Sterling Silver", gemColor: GEM_COLORS.None, gemstone: "None" } },
  { label: "Bangles", href: "/collections/bangles", art: { category: "bangles", motif: "band", metal: "Gold Plated", gemColor: GEM_COLORS.Emerald, gemstone: "Emerald" } },
  { label: "Sets", href: "/collections/sets", art: { category: "sets", motif: "halo", metal: "Gold Plated", gemColor: GEM_COLORS.Ruby, gemstone: "Ruby" } },
  { label: "Mangalsutra", href: "/collections/mangalsutras", art: { category: "mangalsutras", motif: "beads", metal: "Gold Plated", gemColor: GEM_COLORS.Zircon, gemstone: "Zircon" } },
  { label: "Nose Pins", href: "/collections/nose-pins", art: { category: "nose-pins", motif: "floral", metal: "Sterling Silver", gemColor: GEM_COLORS.Ruby, gemstone: "Ruby" } },
  { label: "Men", href: "/collections/men", art: { category: "chains", motif: "plain", metal: "Oxidised Silver", gemColor: GEM_COLORS.None, gemstone: "None" } },
];

export function CategoryCircles() {
  return (
    <section className="container-k pt-10 md:pt-14">
      <h2 className="section-title mb-6 text-center">Shop by Category</h2>
      <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-10 md:gap-5 md:px-0">
        {CATS.map((c, i) => (
          <Link key={c.label} href={c.href} className="group flex w-[22%] shrink-0 flex-col items-center gap-2 md:w-auto">
            <div className="aspect-square w-full overflow-hidden rounded-full ring-1 ring-line transition group-hover:ring-2 group-hover:ring-kanak">
              <ProductArt uid={`cat${i}`} {...c.art} className="h-full w-full transition-transform duration-500 group-hover:scale-110" />
            </div>
            <span className="text-center text-xs font-semibold md:text-sm">{c.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function GiftingTiles() {
  const tiles = [
    { label: "Under", price: "₹999", href: "/collections/under-999", bg: "from-[#F8EBE6] to-[#F1D6CB]" },
    { label: "Under", price: "₹1,999", href: "/collections/under-1999", bg: "from-[#EEF0F5] to-[#D9DFEA]" },
    { label: "Under", price: "₹2,999", href: "/collections/under-2999", bg: "from-[#F3ECE3] to-[#E7D8C3]" },
    { label: "Premium", price: "₹3,999+", href: "/collections/premium", bg: "from-[#2B3160] to-[#1B1F3B]", dark: true },
  ];
  return (
    <section className="container-k py-10 md:py-14">
      <div className="mb-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-kanak-dark">Gifting made easy</p>
        <h2 className="section-title mt-2">Find the perfect gift, by budget</h2>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {tiles.map((t) => (
          <Link key={t.price} href={t.href} className={`group relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${t.bg} ${t.dark ? "text-white" : ""}`}>
            <Sparkles className={`absolute right-4 top-4 ${t.dark ? "text-kanak-light" : "text-kanak"}`} size={20} />
            <span className="text-sm uppercase tracking-[0.25em] opacity-70">{t.label}</span>
            <span className="font-display text-4xl font-semibold md:text-5xl">{t.price}</span>
            <span className="mt-2 text-xs font-semibold underline underline-offset-4 opacity-0 transition group-hover:opacity-100">Shop now</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

const GEMS: { name: Gemstone; meaning: string; month: string }[] = [
  { name: "Emerald", meaning: "Wisdom & growth", month: "May" },
  { name: "Ruby", meaning: "Passion & courage", month: "July" },
  { name: "Sapphire", meaning: "Truth & calm", month: "September" },
  { name: "Amethyst", meaning: "Peace & clarity", month: "February" },
  { name: "Pearl", meaning: "Purity & grace", month: "June" },
  { name: "Moonstone", meaning: "Intuition", month: "June" },
  { name: "Garnet", meaning: "Protection", month: "January" },
  { name: "Blue Topaz", meaning: "Communication", month: "December" },
];

export function ShopByGemstone() {
  return (
    <section className="bg-ink py-14 text-white md:py-20">
      <div className="container-k">
        <div className="mb-10 flex flex-col items-center text-center">
          <Gem className="mb-3 text-kanak-light" />
          <h2 className="section-title">Shop by Gemstone</h2>
          <p className="mt-2 max-w-xl text-sm text-white/70">Every Kanak gemstone is natural, lab-certified and hand-set by artisans in Jaipur. Find your birthstone, or the one that speaks to you.</p>
        </div>
        <div className="grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-6">
          {GEMS.map((g) => (
            <Link key={g.name} href={g.name === "Pearl" ? "/collections/monsoon-pearls" : `/collections/gemstone?gemstone=${encodeURIComponent(g.name)}`} className="group flex flex-col items-center text-center">
              <div className="relative mb-3 flex aspect-square w-full items-center justify-center">
                <div className="absolute inset-2 rounded-full opacity-40 blur-xl transition group-hover:opacity-80" style={{ background: GEM_COLORS[g.name] }} />
                <svg viewBox="0 0 100 100" className="relative h-full w-full transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-6">
                  <defs>
                    <radialGradient id={`sg-${g.name.replace(/\s/g, "")}`} cx="0.35" cy="0.3" r="0.85">
                      <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
                      <stop offset="0.35" stopColor={GEM_COLORS[g.name]} />
                      <stop offset="1" stopColor="#000" stopOpacity="0.55" />
                    </radialGradient>
                  </defs>
                  {g.name === "Pearl" || g.name === "Moonstone" ? (
                    <circle cx="50" cy="52" r="32" fill={`url(#sg-${g.name.replace(/\s/g, "")})`} />
                  ) : (
                    <g>
                      <path d="M50 88 L14 40 L28 18 H72 L86 40 Z" fill={GEM_COLORS[g.name]} />
                      <path d="M50 88 L14 40 L28 18 H72 L86 40 Z" fill={`url(#sg-${g.name.replace(/\s/g, "")})`} opacity="0.9" />
                      <path d="M14 40 H86 M28 18 L38 40 L50 18 L62 40 L72 18 M38 40 L50 88 L62 40" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.2" fill="none" />
                    </g>
                  )}
                </svg>
              </div>
              <span className="text-sm font-semibold">{g.name}</span>
              <span className="text-[11px] text-white/60">{g.meaning}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const COLLECTION_ART: Record<string, Art> = {
  "navratna-edit": { category: "rings", motif: "halo", metal: "Gold Plated", gemColor: GEM_COLORS.Sapphire, gemstone: "Sapphire" },
  "lotus-garden": { category: "pendants", motif: "floral", metal: "Sterling Silver", gemColor: GEM_COLORS.Ruby, gemstone: "Ruby" },
  celestial: { category: "pendants", motif: "moon", metal: "Sterling Silver", gemColor: GEM_COLORS.Moonstone, gemstone: "Moonstone" },
  "monsoon-pearls": { category: "earrings", motif: "drop", metal: "Sterling Silver", gemColor: GEM_COLORS.Pearl, gemstone: "Pearl" },
  heirloom: { category: "earrings", motif: "jhumka", metal: "Oxidised Silver", gemColor: GEM_COLORS.Ruby, gemstone: "Ruby" },
  "love-notes": { category: "pendants", motif: "heart", metal: "Rose Gold Plated", gemColor: GEM_COLORS.Ruby, gemstone: "Ruby" },
  "protection-charms": { category: "pendants", motif: "evil-eye", metal: "Sterling Silver", gemColor: GEM_COLORS["Evil Eye Enamel"], gemstone: "Evil Eye Enamel" },
  "kanak-classics": { category: "rings", motif: "solitaire", metal: "Sterling Silver", gemColor: GEM_COLORS.Zircon, gemstone: "Zircon" },
};

export function CollectionsGrid() {
  return (
    <section className="container-k py-10 md:py-14">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-kanak-dark">Signature collections</p>
          <h2 className="section-title mt-2">Stories in silver</h2>
        </div>
        <Link href="/pages/collections" className="text-sm font-semibold underline underline-offset-4">
          All collections
        </Link>
      </div>
      <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-4 md:px-0">
        {SIGNATURE_COLLECTIONS.map((slug) => {
          const c = getCollectionDef(slug)!;
          return (
            <Link key={slug} href={`/collections/${slug}`} className="group relative block aspect-[3/4] w-[62%] shrink-0 overflow-hidden rounded-2xl md:w-auto">
              <ProductArt uid={`col-${slug}`} {...COLLECTION_ART[slug]} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${c.tone}EE 0%, ${c.tone}66 35%, transparent 65%)` }} />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="font-display text-2xl font-semibold md:text-3xl">{c.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-white/80">{c.description}</p>
                <span className="mt-3 inline-block text-xs font-bold uppercase tracking-widest text-kanak-light">Explore →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function OccasionTiles() {
  const occ: { label: string; href: string; art: Art; bg: string }[] = [
    { label: "Wedding", href: "/collections/wedding", art: { category: "sets", motif: "halo", metal: "Gold Plated", gemColor: GEM_COLORS.Emerald, gemstone: "Emerald" }, bg: "#F3DCCF" },
    { label: "Anniversary", href: "/collections/anniversary", art: { category: "rings", motif: "band", metal: "Rose Gold Plated", gemColor: GEM_COLORS.Zircon, gemstone: "Zircon" }, bg: "#F8EBE6" },
    { label: "Birthday", href: "/collections/birthday", art: { category: "earrings", motif: "butterfly", metal: "Sterling Silver", gemColor: GEM_COLORS["Blue Topaz"], gemstone: "Blue Topaz" }, bg: "#E5EEF6" },
    { label: "Festive", href: "/collections/festive", art: { category: "earrings", motif: "jhumka", metal: "Gold Plated", gemColor: GEM_COLORS.Ruby, gemstone: "Ruby" }, bg: "#F6E6C9" },
    { label: "Office Wear", href: "/collections/office", art: { category: "earrings", motif: "stud", metal: "Sterling Silver", gemColor: GEM_COLORS.Zircon, gemstone: "Zircon" }, bg: "#EEF0F5" },
    { label: "Just Because", href: "/collections/evil-eye", art: { category: "bracelets", motif: "charm", metal: "Sterling Silver", gemColor: GEM_COLORS.Amethyst, gemstone: "Amethyst" }, bg: "#EEE5F4" },
  ];
  return (
    <section className="container-k py-10 md:py-14">
      <h2 className="section-title mb-6 text-center">Shop by Occasion</h2>
      <div className="grid grid-cols-3 gap-3 md:grid-cols-6 md:gap-5">
        {occ.map((o, i) => (
          <Link key={o.label} href={o.href} className="group overflow-hidden rounded-2xl" style={{ background: o.bg }}>
            <div className="aspect-[4/5] overflow-hidden">
              <ProductArt uid={`occ${i}`} {...o.art} className="h-full w-full transition-transform duration-500 group-hover:scale-110" />
            </div>
            <p className="py-3 text-center text-sm font-semibold">{o.label}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function HimHerBanners() {
  return (
    <section className="container-k grid gap-4 py-10 md:grid-cols-2 md:gap-6 md:py-14">
      {[
        { t: "For Her", s: "Delicate, dazzling, made to be gifted", href: "/collections/gifts-for-her", art: { category: "pendants", motif: "halo", metal: "Rose Gold Plated", gemColor: GEM_COLORS.Amethyst, gemstone: "Amethyst" } as Art, bg: "linear-gradient(120deg,#F8EBE6,#EED3C6)", dark: false },
        { t: "For Him", s: "Bold chains, signets and curb links", href: "/collections/men", art: { category: "rings", motif: "plain", metal: "Oxidised Silver", gemColor: GEM_COLORS.Sapphire, gemstone: "Sapphire" } as Art, bg: "linear-gradient(120deg,#1B1F3B,#2B3160)", dark: true },
      ].map((b, i) => (
        <Link key={b.t} href={b.href} className="group relative flex h-64 items-center overflow-hidden rounded-2xl md:h-80" style={{ background: b.bg }}>
          <div className={`z-10 max-w-[55%] p-8 ${b.dark ? "text-white" : ""}`}>
            <p className="font-display text-4xl font-semibold md:text-5xl">{b.t}</p>
            <p className={`mt-2 text-sm ${b.dark ? "text-white/75" : "text-ink/70"}`}>{b.s}</p>
            <span className={`mt-6 inline-flex ${b.dark ? "btn-gold" : "btn-primary"}`}>Shop now</span>
          </div>
          <div className="absolute -right-6 top-1/2 h-64 w-64 -translate-y-1/2 overflow-hidden rounded-full shadow-2xl transition-transform duration-500 group-hover:scale-105 md:h-72 md:w-72">
            <ProductArt uid={`hh${i}`} {...b.art} className="h-full w-full" />
          </div>
        </Link>
      ))}
    </section>
  );
}

export function PromoBanners() {
  return (
    <section className="container-k grid gap-4 md:grid-cols-3 md:gap-6">
      <Link href="/collections/personalised" className="group relative overflow-hidden rounded-2xl bg-sand p-8 md:col-span-2">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-kanak-dark">Make it personal</p>
        <p className="mt-2 font-display text-4xl font-semibold">Engrave a name, a date, a secret</p>
        <p className="mt-2 max-w-md text-sm text-ink/70">Free engraving on lockets, dog tags and charm bracelets. Ready to ship in 48 hours.</p>
        <span className="btn-primary mt-6">Personalise now</span>
        <div className="absolute -bottom-10 right-4 hidden h-56 w-56 overflow-hidden rounded-full md:block">
          <ProductArt uid="promo-pers" category="pendants" motif="heart" metal="Sterling Silver" gemColor={GEM_COLORS.Zircon} gemstone="Zircon" className="h-full w-full" />
        </div>
      </Link>
      <Link href="/pages/gift-cards" className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-kanak to-kanak-dark p-8 text-white">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/80">Can&apos;t decide?</p>
          <p className="mt-2 font-display text-4xl font-semibold">Kanak Gift Cards</p>
          <p className="mt-2 text-sm text-white/85">Let them choose their sparkle. Delivered instantly by email.</p>
        </div>
        <span className="mt-6 inline-flex w-fit rounded-lg bg-white px-5 py-3 text-sm font-bold text-kanak-dark">Buy a gift card</span>
      </Link>
    </section>
  );
}

const TESTIMONIALS = [
  { name: "Aishwarya M.", city: "Bengaluru", text: "The emerald ring is even more beautiful in person. Came with a gemstone certificate and the prettiest box. My new favourite jewellery brand!", rating: 5 },
  { name: "Rohan K.", city: "Pune", text: "Bought the infinity pendant for my wife's birthday. It arrived in two days, and the silver hasn't lost its shine after months of daily wear.", rating: 5 },
  { name: "Sanya G.", city: "Delhi", text: "Ordered jhumkas for my sister's wedding and got so many compliments. Exchange for a different size was hassle-free too.", rating: 5 },
  { name: "Meenal P.", city: "Jaipur", text: "I visited the Johari Bazaar store and loved the craftsmanship. The staff helped me pick my birthstone. Highly recommended!", rating: 4 },
];

export function Testimonials() {
  return (
    <section className="bg-blush/60 py-14 md:py-20">
      <div className="container-k">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-kanak-dark">4.8★ from 50,000+ customers</p>
          <h2 className="section-title mt-2">Loved across India</h2>
        </div>
        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-4 md:px-0">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="w-[80%] shrink-0 rounded-2xl bg-white p-6 shadow-sm md:w-auto">
              <Quote className="text-kanak-light" size={28} />
              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={14} className={i < t.rating ? "fill-kanak text-kanak" : "text-line"} />
                ))}
              </div>
              <blockquote className="mt-3 text-sm leading-relaxed text-ink/80">{t.text}</blockquote>
              <figcaption className="mt-4 text-sm font-semibold">
                {t.name} <span className="font-normal text-muted">· {t.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StoreBanner() {
  return (
    <section className="container-k py-10 md:py-14">
      <div className="grid overflow-hidden rounded-2xl bg-ink text-white md:grid-cols-2">
        <div className="p-8 md:p-12">
          <MapPin className="text-kanak-light" />
          <p className="mt-3 font-display text-4xl font-semibold">Visit a Kanak store</p>
          <p className="mt-3 max-w-md text-sm text-white/75">Try on our collections, get your ring size measured and meet our gemstone experts. Free cleaning and polishing for life at every store.</p>
          <Link href="/pages/store-locator" className="btn-gold mt-6">
            Find a store near you
          </Link>
        </div>
        <div className="relative min-h-56 bg-[radial-gradient(circle_at_30%_30%,#3B2A6B,#1B1F3B_70%)]">
          <svg viewBox="0 0 400 260" className="absolute inset-0 h-full w-full opacity-60" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <path key={i} d={`M0 ${20 + i * 18} Q 200 ${(i % 2 ? -1 : 1) * 30 + 20 + i * 18} 400 ${20 + i * 18}`} stroke="#ECD9B0" strokeOpacity="0.15" fill="none" />
            ))}
            {[
              [120, 90],
              [230, 140],
              [300, 70],
              [180, 200],
            ].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="14" fill="#B8893B" opacity="0.3" />
                <circle cx={x} cy={y} r="6" fill="#ECD9B0" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

export function USPStrip() {
  const usps = [
    { icon: BadgeCheck, t: "BIS Hallmarked 925", s: "Certified sterling silver" },
    { icon: Gem, t: "Natural Gemstones", s: "Lab-certified authenticity" },
    { icon: ShieldCheck, t: "1-Year Warranty", s: "On plating and stones" },
    { icon: RefreshCcw, t: "30-Day Returns", s: "Easy, no questions asked" },
    { icon: Truck, t: "Free Shipping", s: "On orders above ₹999" },
  ];
  return (
    <section className="border-y border-line bg-ivory">
      <div className="container-k grid grid-cols-2 gap-6 py-8 md:grid-cols-5">
        {usps.map(({ icon: Icon, t, s }) => (
          <div key={t} className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-kanak-dark ring-1 ring-line">
              <Icon size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold">{t}</p>
              <p className="text-xs text-muted">{s}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
