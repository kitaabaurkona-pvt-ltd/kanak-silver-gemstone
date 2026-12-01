import Link from "next/link";
import { BadgeCheck, Gem, Gift, RefreshCcw, ShieldCheck, Sparkles, Truck, Star, Quote, MapPin, Percent, Award } from "lucide-react";
import ProductArt from "@/components/product/ProductArt";
import Slider from "@/components/ui/Slider";
import Reveal from "@/components/ui/Reveal";
import { GEM_COLORS } from "@/lib/data/products";
import { getCollectionDef, SIGNATURE_COLLECTIONS } from "@/lib/data/collections";
import type { Category, Gemstone, Metal, Motif } from "@/lib/types";

type Art = { category: Category; motif: Motif; metal: Metal; gemColor: string; gemstone: string };

function SectionHead({ eyebrow, title, sub, center = false, light = false, action }: { eyebrow?: string; title: string; sub?: string; center?: boolean; light?: boolean; action?: React.ReactNode }) {
  return (
    <Reveal className={`mb-8 flex gap-4 ${center ? "flex-col items-center text-center" : "items-end justify-between"}`}>
      <div>
        {eyebrow && <p className={`mb-2 text-xs font-bold uppercase tracking-[0.3em] ${light ? "text-kanak-light" : "text-kanak-dark"}`}>✦ {eyebrow}</p>}
        <h2 className="section-title">{title}</h2>
        {sub && <p className={`mt-2 max-w-xl text-sm ${center ? "mx-auto" : ""} ${light ? "text-white/70" : "text-muted"}`}>{sub}</p>}
      </div>
      {action}
    </Reveal>
  );
}

/* ───────────────────────── Marquee ticker ───────────────────────── */

export function MarqueeStrip() {
  const items = ["BIS Hallmarked 925 Silver", "Certified Natural Gemstones", "Free Shipping above ₹999", "30-Day Easy Returns", "1-Year Warranty", "Cash on Delivery", "Free Lifetime Polishing", "Handcrafted in Jaipur"];
  const row = [...items, ...items];
  return (
    <div className="animate-gradient overflow-hidden bg-gradient-to-r from-kanak-dark via-kanak to-kanak-dark bg-[length:200%_auto] py-3 text-white">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.18em]">
            {t} <span className="text-white/70">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── Categories ───────────────────────── */

const CATS: { label: string; href: string; ring: string; art: Art }[] = [
  { label: "Rings", href: "/collections/rings", ring: "from-kanak to-ruby", art: { category: "rings", motif: "solitaire", metal: "Sterling Silver", gemColor: GEM_COLORS.Zircon, gemstone: "Zircon" } },
  { label: "Earrings", href: "/collections/earrings", ring: "from-rose to-amethyst", art: { category: "earrings", motif: "drop", metal: "Sterling Silver", gemColor: GEM_COLORS.Pearl, gemstone: "Pearl" } },
  { label: "Pendants", href: "/collections/pendants", ring: "from-ruby to-kanak", art: { category: "pendants", motif: "heart", metal: "Rose Gold Plated", gemColor: GEM_COLORS.Ruby, gemstone: "Ruby" } },
  { label: "Bracelets", href: "/collections/bracelets", ring: "from-sapphire to-topaz", art: { category: "bracelets", motif: "tennis", metal: "Sterling Silver", gemColor: GEM_COLORS.Sapphire, gemstone: "Sapphire" } },
  { label: "Anklets", href: "/collections/anklets", ring: "from-topaz to-jade", art: { category: "anklets", motif: "beads", metal: "Sterling Silver", gemColor: GEM_COLORS.None, gemstone: "None" } },
  { label: "Bangles", href: "/collections/bangles", ring: "from-jade to-kanak", art: { category: "bangles", motif: "band", metal: "Gold Plated", gemColor: GEM_COLORS.Emerald, gemstone: "Emerald" } },
  { label: "Sets", href: "/collections/sets", ring: "from-ruby to-amethyst", art: { category: "sets", motif: "halo", metal: "Gold Plated", gemColor: GEM_COLORS.Ruby, gemstone: "Ruby" } },
  { label: "Mangalsutra", href: "/collections/mangalsutras", ring: "from-ink to-kanak", art: { category: "mangalsutras", motif: "beads", metal: "Gold Plated", gemColor: GEM_COLORS.Zircon, gemstone: "Zircon" } },
  { label: "Nose Pins", href: "/collections/nose-pins", ring: "from-rose to-ruby", art: { category: "nose-pins", motif: "floral", metal: "Sterling Silver", gemColor: GEM_COLORS.Ruby, gemstone: "Ruby" } },
  { label: "Men", href: "/collections/men", ring: "from-ink to-sapphire", art: { category: "chains", motif: "plain", metal: "Oxidised Silver", gemColor: GEM_COLORS.None, gemstone: "None" } },
  { label: "Evil Eye", href: "/collections/evil-eye", ring: "from-sapphire to-topaz", art: { category: "pendants", motif: "evil-eye", metal: "Sterling Silver", gemColor: GEM_COLORS["Evil Eye Enamel"], gemstone: "Evil Eye Enamel" } },
  { label: "Gemstones", href: "/collections/gemstone", ring: "from-amethyst to-jade", art: { category: "rings", motif: "halo", metal: "Gold Plated", gemColor: GEM_COLORS.Amethyst, gemstone: "Amethyst" } },
];

export function CategoryCircles() {
  return (
    <section className="container-k pt-12 md:pt-16">
      <SectionHead eyebrow="Explore" title="Shop by Category" center />
      <Reveal delay={100}>
        <Slider itemClass="w-[26%] sm:w-[18%] md:w-[12.5%] lg:w-[10.5%]" gapClass="gap-3 md:gap-5" indicator="none" label="Categories">
          {CATS.map((c, i) => (
            <Link key={c.label} href={c.href} className="group flex flex-col items-center gap-2.5 py-1">
              <div className={`w-full rounded-full bg-gradient-to-br p-[3px] transition duration-500 group-hover:rotate-6 group-hover:scale-105 ${c.ring}`}>
                <div className="aspect-square overflow-hidden rounded-full bg-white p-[3px]">
                  <div className="h-full w-full overflow-hidden rounded-full">
                    <ProductArt uid={`cat${i}`} {...c.art} className="h-full w-full transition-transform duration-700 group-hover:scale-125" />
                  </div>
                </div>
              </div>
              <span className="text-center text-xs font-semibold transition group-hover:text-kanak-dark md:text-sm">{c.label}</span>
            </Link>
          ))}
        </Slider>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Offer banner slider ───────────────────────── */

const OFFERS: { eyebrow: string; title: string; sub: string; cta: string; href: string; bg: string; icon: typeof Gift; art: Art }[] = [
  { eyebrow: "Limited time", title: "Buy 2, get 10% off", sub: "Mix and match any two pieces. Auto-applied at checkout.", cta: "Start stacking", href: "/collections/bestsellers", bg: "linear-gradient(120deg,#6B3FA0,#9B5BC8 60%,#C98BE0)", icon: Percent, art: { category: "rings", motif: "band", metal: "Rose Gold Plated", gemColor: GEM_COLORS.Amethyst, gemstone: "Amethyst" } },
  { eyebrow: "Gift ready", title: "Free gift box & note", sub: "Every order ships in a signature Kanak box. Add a handwritten note.", cta: "Shop gifts", href: "/pages/gift-store", bg: "linear-gradient(120deg,#9B1B3A,#C2475E 60%,#F08A8A)", icon: Gift, art: { category: "pendants", motif: "heart", metal: "Rose Gold Plated", gemColor: GEM_COLORS.Ruby, gemstone: "Ruby" } },
  { eyebrow: "Birthstone of the month", title: "December · Blue Topaz", sub: "Sky-blue sparkle for winter birthdays, from ₹1,399.", cta: "Shop Blue Topaz", href: "/collections/gemstone?gemstone=Blue%20Topaz", bg: "linear-gradient(120deg,#1E3F8A,#2F8FC4 60%,#7CC4F5)", icon: Award, art: { category: "earrings", motif: "butterfly", metal: "Sterling Silver", gemColor: GEM_COLORS["Blue Topaz"], gemstone: "Blue Topaz" } },
  { eyebrow: "Wedding edit", title: "Bridal sets from ₹4,599", sub: "Matching necklaces and earrings with natural stones.", cta: "Shop bridal", href: "/collections/wedding", bg: "linear-gradient(120deg,#0A3D2E,#0F6B4F 60%,#36A27A)", icon: Sparkles, art: { category: "sets", motif: "halo", metal: "Gold Plated", gemColor: GEM_COLORS.Emerald, gemstone: "Emerald" } },
];

export function OfferSlider() {
  return (
    <section className="container-k py-10 md:py-12">
      <Reveal>
        <Slider itemClass="w-[88%] md:w-[48.5%]" autoplay={4500} indicator="dots" label="Offers">
          {OFFERS.map((o, i) => (
            <Link key={o.title} href={o.href} className="shine group relative flex h-56 items-center overflow-hidden rounded-2xl p-7 text-white md:h-64 md:p-9" style={{ background: o.bg }}>
              <div className="relative z-10 max-w-[60%]">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-white/80">
                  <o.icon size={14} /> {o.eyebrow}
                </p>
                <p className="mt-2 font-display text-3xl font-semibold leading-tight md:text-4xl">{o.title}</p>
                <p className="mt-2 text-sm text-white/80">{o.sub}</p>
                <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-xs font-bold text-ink transition group-hover:gap-2">
                  {o.cta} →
                </span>
              </div>
              <div className="absolute -right-8 top-1/2 h-56 w-56 -translate-y-1/2 animate-float-slow overflow-hidden rounded-full shadow-2xl ring-8 ring-white/20 md:h-64 md:w-64" style={{ animationDelay: `${i * 0.7}s` }}>
                <ProductArt uid={`offer${i}`} {...o.art} className="h-full w-full transition-transform duration-700 group-hover:scale-110" />
              </div>
            </Link>
          ))}
        </Slider>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Gifting by budget ───────────────────────── */

export function GiftingTiles() {
  const tiles = [
    { label: "Under", price: "₹999", href: "/collections/under-999", bg: "from-[#FDE1D3] via-[#F9C9B6] to-[#F3A9A0]", ink: "text-ruby", art: { category: "earrings", motif: "stud", metal: "Rose Gold Plated", gemColor: GEM_COLORS.Ruby, gemstone: "Ruby" } as Art },
    { label: "Under", price: "₹1,999", href: "/collections/under-1999", bg: "from-[#E3EEFA] via-[#C9DCF5] to-[#A9C4EE]", ink: "text-sapphire", art: { category: "pendants", motif: "evil-eye", metal: "Sterling Silver", gemColor: GEM_COLORS["Evil Eye Enamel"], gemstone: "Evil Eye Enamel" } as Art },
    { label: "Under", price: "₹2,999", href: "/collections/under-2999", bg: "from-[#E2F3EC] via-[#BFE6D4] to-[#93D2B6]", ink: "text-jade", art: { category: "rings", motif: "halo", metal: "Sterling Silver", gemColor: GEM_COLORS.Emerald, gemstone: "Emerald" } as Art },
    { label: "Premium", price: "₹3,999+", href: "/collections/premium", bg: "from-[#2B3160] via-[#3B2A6B] to-[#1B1F3B]", ink: "text-gradient-gold", dark: true, art: { category: "sets", motif: "halo", metal: "Gold Plated", gemColor: GEM_COLORS.Sapphire, gemstone: "Sapphire" } as Art },
  ];
  return (
    <section className="container-k py-10 md:py-14">
      <SectionHead eyebrow="Gifting made easy" title="Find the perfect gift, by budget" center />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {tiles.map((t, i) => (
          <Reveal key={t.price} delay={i * 90} dir="zoom">
            <Link href={t.href} className={`shine card-lift group relative flex aspect-[4/5] flex-col items-center justify-start overflow-hidden rounded-2xl bg-gradient-to-br pt-7 md:aspect-[4/4.4] ${t.bg} ${t.dark ? "text-white" : ""}`}>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] opacity-70">{t.label}</span>
              <span className={`font-display text-4xl font-bold md:text-5xl ${t.ink}`}>{t.price}</span>
              <div className="absolute -bottom-10 left-1/2 h-40 w-40 -translate-x-1/2 overflow-hidden rounded-full shadow-xl ring-4 ring-white/60 transition-transform duration-500 group-hover:-translate-y-3 group-hover:scale-105 md:h-48 md:w-48">
                <ProductArt uid={`gift${i}`} {...t.art} className="h-full w-full" />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Shop by gemstone ───────────────────────── */

const GEMS: { name: Gemstone; meaning: string }[] = [
  { name: "Emerald", meaning: "Wisdom & growth" },
  { name: "Ruby", meaning: "Passion & courage" },
  { name: "Sapphire", meaning: "Truth & calm" },
  { name: "Amethyst", meaning: "Peace & clarity" },
  { name: "Pearl", meaning: "Purity & grace" },
  { name: "Moonstone", meaning: "Intuition" },
  { name: "Garnet", meaning: "Protection" },
  { name: "Blue Topaz", meaning: "Communication" },
  { name: "Citrine", meaning: "Joy & abundance" },
  { name: "Opal", meaning: "Creativity" },
];

export function ShopByGemstone() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(120%_90%_at_50%_0%,#3B2A6B_0%,#1B1F3B_55%,#0F1228_100%)] py-16 text-white md:py-24">
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-ruby/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-jade/30 blur-3xl" />
      <div className="container-k relative">
        <SectionHead eyebrow="Natural · Certified · Hand-set" title="Shop by Gemstone" sub="Every Kanak gemstone is natural, lab-certified and hand-set by artisans in Jaipur. Find your birthstone, or the one that speaks to you." center light />
        <Reveal delay={100}>
          <Slider itemClass="w-[30%] sm:w-[20%] md:w-[13%] lg:w-[10%]" gapClass="gap-4 md:gap-6" indicator="bar" dark label="Gemstones">
            {GEMS.map((g, i) => {
              const gid = `sg-${g.name.replace(/\s/g, "")}`;
              return (
                <Link key={g.name} href={g.name === "Pearl" ? "/collections/monsoon-pearls" : `/collections/gemstone?gemstone=${encodeURIComponent(g.name)}`} className="group flex flex-col items-center text-center">
                  <div className="relative mb-3 flex aspect-square w-full items-center justify-center">
                    <div className="absolute inset-3 rounded-full opacity-50 blur-xl transition duration-500 group-hover:scale-125 group-hover:opacity-100" style={{ background: GEM_COLORS[g.name] }} />
                    <svg viewBox="0 0 100 100" className="relative h-full w-full animate-float transition-transform duration-500 group-hover:scale-110" style={{ animationDelay: `${(i % 5) * 0.5}s` }}>
                      <defs>
                        <radialGradient id={gid} cx="0.35" cy="0.3" r="0.85">
                          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
                          <stop offset="0.35" stopColor={GEM_COLORS[g.name]} />
                          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
                        </radialGradient>
                      </defs>
                      {g.name === "Pearl" || g.name === "Moonstone" || g.name === "Opal" ? (
                        <circle cx="50" cy="52" r="32" fill={`url(#${gid})`} />
                      ) : (
                        <g>
                          <path d="M50 88 L14 40 L28 18 H72 L86 40 Z" fill={GEM_COLORS[g.name]} />
                          <path d="M50 88 L14 40 L28 18 H72 L86 40 Z" fill={`url(#${gid})`} opacity="0.9" />
                          <path d="M14 40 H86 M28 18 L38 40 L50 18 L62 40 L72 18 M38 40 L50 88 L62 40" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.2" fill="none" />
                        </g>
                      )}
                      <path d="M70 22 Q70 28 76 28 Q70 28 70 34 Q70 28 64 28 Q70 28 70 22Z" fill="#fff" className="animate-twinkle" style={{ transformOrigin: "70px 28px", animationDelay: `${i * 0.3}s` }} />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold">{g.name}</span>
                  <span className="text-[11px] text-white/60">{g.meaning}</span>
                </Link>
              );
            })}
          </Slider>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Signature collections ───────────────────────── */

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
    <section className="bg-gradient-to-b from-white via-lilac/60 to-white py-12 md:py-16">
      <div className="container-k">
        <SectionHead
          eyebrow="Signature collections"
          title="Stories in silver"
          action={
            <Link href="/pages/collections" className="shrink-0 text-sm font-semibold underline decoration-kanak decoration-2 underline-offset-4">
              All collections →
            </Link>
          }
        />
        <Reveal delay={100}>
          <Slider itemClass="w-[66%] sm:w-[40%] md:w-[31%] lg:w-[23.5%]" autoplay={5000} label="Signature collections">
            {SIGNATURE_COLLECTIONS.map((slug) => {
              const c = getCollectionDef(slug)!;
              return (
                <Link key={slug} href={`/collections/${slug}`} className="card-lift group relative block aspect-[3/4] overflow-hidden rounded-2xl">
                  <ProductArt uid={`col-${slug}`} {...COLLECTION_ART[slug]} className="h-full w-full transition-transform duration-[1200ms] group-hover:scale-110" />
                  <div className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-90" style={{ background: `linear-gradient(to top, ${c.tone}F2 0%, ${c.tone}88 38%, transparent 68%)` }} />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white transition-transform duration-500 group-hover:-translate-y-1">
                    <p className="font-display text-2xl font-semibold md:text-3xl">{c.title}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-white/80">{c.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-kanak-light transition-all group-hover:gap-2">Explore →</span>
                  </div>
                </Link>
              );
            })}
          </Slider>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Occasions ───────────────────────── */

export function OccasionTiles() {
  const occ: { label: string; href: string; art: Art; bg: string }[] = [
    { label: "Wedding", href: "/collections/wedding", art: { category: "sets", motif: "halo", metal: "Gold Plated", gemColor: GEM_COLORS.Emerald, gemstone: "Emerald" }, bg: "linear-gradient(160deg,#F9D9C8,#F3B9A4)" },
    { label: "Anniversary", href: "/collections/anniversary", art: { category: "rings", motif: "band", metal: "Rose Gold Plated", gemColor: GEM_COLORS.Zircon, gemstone: "Zircon" }, bg: "linear-gradient(160deg,#FBE3EA,#F2B8C8)" },
    { label: "Birthday", href: "/collections/birthday", art: { category: "earrings", motif: "butterfly", metal: "Sterling Silver", gemColor: GEM_COLORS["Blue Topaz"], gemstone: "Blue Topaz" }, bg: "linear-gradient(160deg,#E1EEFB,#B5D3F3)" },
    { label: "Festive", href: "/collections/festive", art: { category: "earrings", motif: "jhumka", metal: "Gold Plated", gemColor: GEM_COLORS.Ruby, gemstone: "Ruby" }, bg: "linear-gradient(160deg,#FCEFC9,#F3D27E)" },
    { label: "Office Wear", href: "/collections/office", art: { category: "earrings", motif: "stud", metal: "Sterling Silver", gemColor: GEM_COLORS.Zircon, gemstone: "Zircon" }, bg: "linear-gradient(160deg,#EEF0F5,#CED4E2)" },
    { label: "Just Because", href: "/collections/evil-eye", art: { category: "bracelets", motif: "charm", metal: "Sterling Silver", gemColor: GEM_COLORS.Amethyst, gemstone: "Amethyst" }, bg: "linear-gradient(160deg,#EEE6F8,#D2BDEE)" },
  ];
  return (
    <section className="container-k py-10 md:py-14">
      <SectionHead eyebrow="Celebrate" title="Shop by Occasion" center />
      <Reveal delay={100}>
        <Slider itemClass="w-[42%] sm:w-[30%] md:w-[15.8%]" gapClass="gap-3 md:gap-4" indicator="none" label="Occasions">
          {occ.map((o, i) => (
            <Link key={o.label} href={o.href} className="card-lift group block overflow-hidden rounded-2xl" style={{ background: o.bg }}>
              <div className="aspect-[4/5] overflow-hidden">
                <ProductArt uid={`occ${i}`} {...o.art} className="h-full w-full mix-blend-multiply transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2" />
              </div>
              <p className="py-3 text-center text-sm font-bold tracking-wide">{o.label}</p>
            </Link>
          ))}
        </Slider>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Him / Her ───────────────────────── */

export function HimHerBanners() {
  return (
    <section className="container-k grid gap-4 py-10 md:grid-cols-2 md:gap-6 md:py-14">
      {[
        { t: "For Her", s: "Delicate, dazzling, made to be gifted", href: "/collections/gifts-for-her", art: { category: "pendants", motif: "halo", metal: "Rose Gold Plated", gemColor: GEM_COLORS.Amethyst, gemstone: "Amethyst" } as Art, bg: "linear-gradient(120deg,#FBE3EA,#F3C1CF 50%,#E99AB2)", dark: false, dir: "left" as const },
        { t: "For Him", s: "Bold chains, signets and curb links", href: "/collections/men", art: { category: "rings", motif: "plain", metal: "Oxidised Silver", gemColor: GEM_COLORS.Sapphire, gemstone: "Sapphire" } as Art, bg: "linear-gradient(120deg,#0F1228,#1E3F8A 60%,#2B3160)", dark: true, dir: "right" as const },
      ].map((b, i) => (
        <Reveal key={b.t} dir={b.dir}>
          <Link href={b.href} className="shine group relative flex h-64 items-center overflow-hidden rounded-2xl md:h-80" style={{ background: b.bg }}>
            <div className={`z-10 max-w-[55%] p-8 ${b.dark ? "text-white" : ""}`}>
              <p className="font-display text-4xl font-semibold md:text-5xl">{b.t}</p>
              <p className={`mt-2 text-sm ${b.dark ? "text-white/75" : "text-ink/70"}`}>{b.s}</p>
              <span className={`mt-6 inline-flex ${b.dark ? "btn-gold" : "btn-primary"}`}>Shop now</span>
            </div>
            <div className="absolute -right-6 top-1/2 h-64 w-64 -translate-y-1/2 animate-float-slow md:h-72 md:w-72" style={{ animationDelay: `${i}s` }}>
              <div className="h-full w-full overflow-hidden rounded-full shadow-2xl ring-8 ring-white/25 transition-transform duration-500 group-hover:scale-105">
                <ProductArt uid={`hh${i}`} {...b.art} className="h-full w-full" />
              </div>
            </div>
          </Link>
        </Reveal>
      ))}
    </section>
  );
}

/* ───────────────────────── Personalised + gift card ───────────────────────── */

export function PromoBanners() {
  return (
    <section className="container-k grid gap-4 md:grid-cols-3 md:gap-6">
      <Reveal className="md:col-span-2" dir="left">
        <Link href="/collections/personalised" className="group relative block h-full overflow-hidden rounded-2xl bg-gradient-to-br from-butter via-peach to-[#F6D3C2] p-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-kanak-dark">✦ Make it personal</p>
          <p className="mt-2 max-w-md font-display text-4xl font-semibold">Engrave a name, a date, a secret</p>
          <p className="mt-2 max-w-sm text-sm text-ink/70">Free engraving on lockets, dog tags and charm bracelets. Ready to ship in 48 hours.</p>
          <span className="shine btn-primary mt-6">Personalise now</span>
          <div className="absolute -bottom-10 right-4 hidden h-56 w-56 animate-float-slow overflow-hidden rounded-full shadow-xl md:block">
            <ProductArt uid="promo-pers" category="pendants" motif="heart" metal="Sterling Silver" gemColor={GEM_COLORS.Zircon} gemstone="Zircon" className="h-full w-full transition-transform duration-700 group-hover:scale-110" />
          </div>
        </Link>
      </Reveal>
      <Reveal dir="right">
        <Link href="/pages/gift-cards" className="shine relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#D4A756,#B8893B_45%,#7A5418)] p-8 text-white">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 animate-spin-slow rounded-full border border-dashed border-white/30" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/80">Can&apos;t decide?</p>
            <p className="mt-2 font-display text-4xl font-semibold">Kanak Gift Cards</p>
            <p className="mt-2 text-sm text-white/85">Let them choose their sparkle. Delivered instantly by email.</p>
          </div>
          <span className="mt-6 inline-flex w-fit rounded-lg bg-white px-5 py-3 text-sm font-bold text-kanak-dark transition hover:scale-105">Buy a gift card</span>
        </Link>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Testimonials ───────────────────────── */

const TESTIMONIALS = [
  { name: "Aishwarya M.", city: "Bengaluru", text: "The emerald ring is even more beautiful in person. Came with a gemstone certificate and the prettiest box. My new favourite jewellery brand!", rating: 5, color: "#0F6B4F" },
  { name: "Rohan K.", city: "Pune", text: "Bought the infinity pendant for my wife's birthday. It arrived in two days, and the silver hasn't lost its shine after months of daily wear.", rating: 5, color: "#1E3F8A" },
  { name: "Sanya G.", city: "Delhi", text: "Ordered jhumkas for my sister's wedding and got so many compliments. Exchange for a different size was hassle-free too.", rating: 5, color: "#9B1B3A" },
  { name: "Meenal P.", city: "Jaipur", text: "I visited the Johari Bazaar store and loved the craftsmanship. The staff helped me pick my birthstone. Highly recommended!", rating: 4, color: "#6B3FA0" },
  { name: "Kavya R.", city: "Hyderabad", text: "The evil eye bracelet is so dainty and the enamel is perfect. I've bought three more as gifts for friends.", rating: 5, color: "#2F8FC4" },
  { name: "Ishaan T.", city: "Mumbai", text: "Heavy, solid silver chain, exactly as described. Packaging felt premium, and customer care on WhatsApp was quick.", rating: 5, color: "#B8893B" },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#F8EBE6,#EEE6F8_50%,#E3EEFA)] py-14 md:py-20">
      <div className="container-k">
        <SectionHead eyebrow="4.8★ from 50,000+ customers" title="Loved across India" center />
        <Reveal delay={100}>
          <Slider itemClass="w-[85%] sm:w-[48%] lg:w-[32%]" autoplay={4000} indicator="dots" label="Customer reviews">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="card-lift flex h-full flex-col rounded-2xl bg-white/85 p-6 shadow-sm backdrop-blur">
                <div className="flex items-center justify-between">
                  <Quote size={30} style={{ color: t.color }} className="opacity-70" />
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} size={14} className={i < t.rating ? "fill-kanak text-kanak" : "text-line"} />
                    ))}
                  </div>
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/80">{t.text}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: t.color }}>
                    {t.name[0]}
                  </span>
                  <span className="text-sm font-semibold">
                    {t.name}
                    <span className="block text-xs font-normal text-muted">{t.city} · Verified buyer</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </Slider>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Store banner ───────────────────────── */

export function StoreBanner() {
  return (
    <section className="container-k py-10 md:py-14">
      <Reveal dir="zoom">
        <div className="grid overflow-hidden rounded-2xl bg-[linear-gradient(120deg,#1B1F3B,#2B3160_55%,#3B2A6B)] text-white md:grid-cols-2">
          <div className="p-8 md:p-12">
            <MapPin className="text-kanak-light" />
            <p className="mt-3 font-display text-4xl font-semibold">
              Visit a <span className="text-gradient-gold">Kanak</span> store
            </p>
            <p className="mt-3 max-w-md text-sm text-white/75">Try on our collections, get your ring size measured and meet our gemstone experts. Free cleaning and polishing for life at every store.</p>
            <Link href="/pages/store-locator" className="shine btn-gold mt-6">
              Find a store near you
            </Link>
          </div>
          <div className="relative min-h-56 overflow-hidden">
            <svg viewBox="0 0 400 260" className="absolute inset-0 h-full w-full" aria-hidden>
              {Array.from({ length: 14 }, (_, i) => (
                <path key={i} d={`M0 ${20 + i * 18} Q 200 ${(i % 2 ? -1 : 1) * 30 + 20 + i * 18} 400 ${20 + i * 18}`} stroke="#ECD9B0" strokeOpacity="0.12" fill="none" />
              ))}
              {[
                [120, 90, "#F08A8A"],
                [230, 140, "#7FE0B5"],
                [300, 70, "#7CC4F5"],
                [180, 200, "#ECD9B0"],
              ].map(([x, y, c], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r="18" fill={c as string} opacity="0.25">
                    <animate attributeName="r" values="10;24;10" dur="3s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.5;0;0.5" dur="3s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
                  </circle>
                  <circle cx={x} cy={y} r="6" fill={c as string} />
                </g>
              ))}
            </svg>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── USPs ───────────────────────── */

export function USPStrip() {
  const usps = [
    { icon: BadgeCheck, t: "BIS Hallmarked 925", s: "Certified sterling silver", c: "from-kanak to-kanak-dark" },
    { icon: Gem, t: "Natural Gemstones", s: "Lab-certified authenticity", c: "from-amethyst to-sapphire" },
    { icon: ShieldCheck, t: "1-Year Warranty", s: "On plating and stones", c: "from-jade to-topaz" },
    { icon: RefreshCcw, t: "30-Day Returns", s: "Easy, no questions asked", c: "from-ruby to-rose" },
    { icon: Truck, t: "Free Shipping", s: "On orders above ₹999", c: "from-sapphire to-topaz" },
  ];
  return (
    <section className="border-b border-line bg-ivory">
      <div className="container-k grid grid-cols-2 gap-6 py-8 md:grid-cols-5">
        {usps.map(({ icon: Icon, t, s, c }, i) => (
          <Reveal key={t} delay={i * 80} className="group flex items-center gap-3">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${c}`}>
              <Icon size={21} />
            </div>
            <div>
              <p className="text-sm font-semibold">{t}</p>
              <p className="text-xs text-muted">{s}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
