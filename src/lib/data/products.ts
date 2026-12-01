import type { Category, Gemstone, Gender, Metal, Motif, Product } from "@/lib/types";

/**
 * Seed catalogue for Kanak Silver & Gemstone.
 * Everything here is placeholder data with a stable shape. When Supabase is connected,
 * `src/lib/catalog.ts` reads the `products` table instead (see supabase/schema.sql + seed.sql).
 */

export const GEM_COLORS: Record<Gemstone, string> = {
  Zircon: "#EEF3FA",
  Amethyst: "#8E5BB5",
  Emerald: "#1F8A5B",
  Ruby: "#B3173B",
  Sapphire: "#1F4FA8",
  Pearl: "#F4EEE6",
  Moonstone: "#D8E3EE",
  Opal: "#CFE6E4",
  Garnet: "#7A1730",
  "Blue Topaz": "#5CB8E0",
  Citrine: "#E9A93A",
  "Evil Eye Enamel": "#2A62C9",
  None: "#E5E7EB",
};

type Tpl = {
  name: string;
  category: Category;
  style: string;
  motif: Motif;
  gems: Gemstone[];
  metals: Metal[];
  base: number;
  gender?: Gender;
  themes?: string[];
  occasions?: string[];
  collections?: string[];
  blurb: string;
};

const T: Tpl[] = [
  // RINGS
  { name: "Solitaire Ring", category: "rings", style: "Solitaire", motif: "solitaire", gems: ["Zircon", "Sapphire", "Emerald", "Ruby"], metals: ["Sterling Silver", "Rose Gold Plated"], base: 1899, occasions: ["Anniversary", "Wedding"], themes: ["Romantic"], collections: ["kanak-classics"], blurb: "A single brilliant stone held high in a four-prong crown, the quiet signature of a promise." },
  { name: "Halo Bloom Ring", category: "rings", style: "Classic", motif: "halo", gems: ["Amethyst", "Blue Topaz", "Garnet"], metals: ["Sterling Silver", "Gold Plated"], base: 2499, occasions: ["Party", "Birthday"], themes: ["Gemstone"], collections: ["navratna-edit"], blurb: "A centre gemstone wrapped in a halo of micro-pavé zircons for extra fire." },
  { name: "Eternity Band", category: "rings", style: "Everyday", motif: "band", gems: ["Zircon", "Emerald"], metals: ["Sterling Silver", "Rose Gold Plated", "Gold Plated"], base: 1599, occasions: ["Anniversary", "Everyday"], themes: ["Romantic"], collections: ["kanak-classics"], blurb: "Channel-set stones run all the way around: stack it, or wear it alone." },
  { name: "Lotus Petal Ring", category: "rings", style: "Statement", motif: "floral", gems: ["Ruby", "Moonstone", "Opal"], metals: ["Sterling Silver", "Oxidised Silver"], base: 2199, occasions: ["Festive", "Party"], themes: ["Nature Inspired"], collections: ["lotus-garden"], blurb: "Five petals open around a glowing centre stone, inspired by temple lotus motifs." },
  { name: "Heartline Ring", category: "rings", style: "Everyday", motif: "heart", gems: ["Ruby", "Zircon", "Garnet"], metals: ["Sterling Silver", "Rose Gold Plated"], base: 1399, occasions: ["Birthday", "Anniversary"], themes: ["Romantic"], collections: ["love-notes"], blurb: "A tilted heart-cut stone on a slim band, a small everyday love note." },
  { name: "Evil Eye Ring", category: "rings", style: "Everyday", motif: "evil-eye", gems: ["Evil Eye Enamel"], metals: ["Sterling Silver", "Gold Plated"], base: 1199, occasions: ["Everyday", "Just Because"], themes: ["Evil Eye", "Spiritual"], collections: ["protection-charms"], blurb: "Hand-enamelled nazar charm to keep bad vibes at bay." },
  { name: "Men's Signet Ring", category: "rings", style: "Classic", motif: "plain", gems: ["None", "Sapphire", "Garnet"], metals: ["Sterling Silver", "Oxidised Silver"], base: 2799, gender: "men", occasions: ["Everyday", "Office"], collections: ["for-him"], blurb: "A weighty, polished signet with a bevelled face, made for him." },
  { name: "Couple Promise Rings", category: "rings", style: "Couples", motif: "band", gems: ["Zircon"], metals: ["Sterling Silver"], base: 3299, gender: "unisex", occasions: ["Anniversary", "Wedding"], themes: ["Romantic"], collections: ["love-notes"], blurb: "His and hers adjustable bands, sold as a matching pair." },
  { name: "Crescent Moon Ring", category: "rings", style: "Everyday", motif: "moon", gems: ["Moonstone", "Opal"], metals: ["Sterling Silver", "Gold Plated"], base: 1499, occasions: ["Everyday", "Birthday"], themes: ["Celestial"], collections: ["celestial"], blurb: "A crescent cradling a luminous moonstone, a quiet celestial glow." },

  // EARRINGS
  { name: "Solitaire Studs", category: "earrings", style: "Studs", motif: "stud", gems: ["Zircon", "Emerald", "Sapphire", "Ruby"], metals: ["Sterling Silver", "Rose Gold Plated"], base: 1299, occasions: ["Everyday", "Office"], collections: ["kanak-classics"], blurb: "Classic four-prong studs: the pair you'll never take off." },
  { name: "Pearl Drop Earrings", category: "earrings", style: "Danglers", motif: "drop", gems: ["Pearl"], metals: ["Sterling Silver", "Gold Plated"], base: 1799, occasions: ["Wedding", "Party"], themes: ["Pearl"], collections: ["monsoon-pearls"], blurb: "Freshwater pearls that sway from a sparkling zircon stud." },
  { name: "Huggie Hoops", category: "earrings", style: "Hoops", motif: "hoop", gems: ["Zircon", "Amethyst"], metals: ["Sterling Silver", "Gold Plated", "Rose Gold Plated"], base: 1599, occasions: ["Everyday", "Office"], collections: ["kanak-classics"], blurb: "Snug pavé hoops that hug the lobe, easy enough for every day." },
  { name: "Temple Jhumkas", category: "earrings", style: "Jhumkis", motif: "jhumka", gems: ["Ruby", "Emerald", "Pearl"], metals: ["Oxidised Silver", "Gold Plated"], base: 2299, occasions: ["Festive", "Wedding"], themes: ["Traditional"], collections: ["heirloom"], blurb: "Bell-shaped jhumkas with granulation work and tiny bead fringes." },
  { name: "Butterfly Studs", category: "earrings", style: "Studs", motif: "butterfly", gems: ["Blue Topaz", "Amethyst", "Opal"], metals: ["Sterling Silver", "Rose Gold Plated"], base: 1399, gender: "women", occasions: ["Birthday", "Just Because"], themes: ["Butterfly", "Nature Inspired"], collections: ["lotus-garden"], blurb: "Tiny winged studs with gemstone inlay, light as air." },
  { name: "Evil Eye Danglers", category: "earrings", style: "Danglers", motif: "evil-eye", gems: ["Evil Eye Enamel"], metals: ["Sterling Silver", "Gold Plated"], base: 1499, occasions: ["Everyday", "Just Because"], themes: ["Evil Eye"], collections: ["protection-charms"], blurb: "Playful nazar drops in blue enamel and silver." },
  { name: "Kids Star Studs", category: "earrings", style: "Studs", motif: "stud", gems: ["Zircon", "Blue Topaz"], metals: ["Sterling Silver"], base: 899, gender: "kids", occasions: ["Birthday"], collections: ["little-ones"], blurb: "Hypoallergenic screw-back studs sized for little ears." },

  // PENDANTS
  { name: "Teardrop Pendant", category: "pendants", style: "Basic", motif: "drop", gems: ["Emerald", "Sapphire", "Amethyst", "Citrine"], metals: ["Sterling Silver", "Gold Plated"], base: 1899, occasions: ["Birthday", "Party"], themes: ["Gemstone"], collections: ["navratna-edit"], blurb: "A pear-cut gemstone on an 18-inch box chain." },
  { name: "Heart Locket Pendant", category: "pendants", style: "Locket", motif: "heart", gems: ["Zircon", "Ruby"], metals: ["Sterling Silver", "Rose Gold Plated"], base: 2199, occasions: ["Anniversary", "Birthday"], themes: ["Romantic", "Personalised"], collections: ["love-notes", "personalised"], blurb: "An opening heart locket. Keep a photo close, or engrave the back." },
  { name: "Evil Eye Pendant", category: "pendants", style: "Everyday", motif: "evil-eye", gems: ["Evil Eye Enamel"], metals: ["Sterling Silver", "Gold Plated", "Rose Gold Plated"], base: 1499, occasions: ["Everyday", "Just Because"], themes: ["Evil Eye", "Spiritual"], collections: ["protection-charms"], blurb: "Our best-loved nazar pendant with a halo of zircons." },
  { name: "Infinity Pendant", category: "pendants", style: "Everyday", motif: "infinity", gems: ["Zircon"], metals: ["Sterling Silver", "Rose Gold Plated"], base: 1599, occasions: ["Anniversary", "Say Thanks"], themes: ["Romantic"], collections: ["love-notes"], blurb: "A pavé infinity loop on a delicate chain, for an endless bond." },
  { name: "Halo Gem Pendant", category: "pendants", style: "Statement", motif: "halo", gems: ["Sapphire", "Emerald", "Ruby", "Garnet"], metals: ["Sterling Silver", "Gold Plated"], base: 2699, occasions: ["Party", "Wedding"], themes: ["Gemstone"], collections: ["navratna-edit"], blurb: "Cushion-cut centre stone ringed in brilliant zircon halo." },
  { name: "Crescent Moon Pendant", category: "pendants", style: "Layered", motif: "moon", gems: ["Moonstone", "Opal"], metals: ["Sterling Silver", "Gold Plated"], base: 1699, occasions: ["Everyday", "Birthday"], themes: ["Celestial"], collections: ["celestial"], blurb: "A crescent cradling a moonstone. Layer it or let it shine solo." },
  { name: "Lotus Pendant", category: "pendants", style: "Statement", motif: "floral", gems: ["Ruby", "Pearl"], metals: ["Oxidised Silver", "Gold Plated"], base: 1999, occasions: ["Festive"], themes: ["Nature Inspired", "Spiritual"], collections: ["lotus-garden", "heirloom"], blurb: "A blooming lotus with hand-set stones, a symbol of grace." },
  { name: "Men's Dog Tag Pendant", category: "pendants", style: "Basic", motif: "plain", gems: ["None"], metals: ["Sterling Silver", "Oxidised Silver"], base: 2299, gender: "men", occasions: ["Everyday"], themes: ["Personalised"], collections: ["for-him", "personalised"], blurb: "Brushed silver tag on a curb chain. Engrave initials for free." },

  // BRACELETS
  { name: "Tennis Bracelet", category: "bracelets", style: "Chains", motif: "tennis", gems: ["Zircon", "Sapphire", "Emerald"], metals: ["Sterling Silver", "Rose Gold Plated"], base: 3499, occasions: ["Wedding", "Party", "Anniversary"], collections: ["kanak-classics"], blurb: "A continuous line of prong-set stones with a secure box clasp." },
  { name: "Charm Bracelet", category: "bracelets", style: "Charms", motif: "charm", gems: ["Zircon", "Amethyst"], metals: ["Sterling Silver"], base: 2499, occasions: ["Birthday", "Just Because"], themes: ["Personalised"], collections: ["personalised"], blurb: "Rolo-link bracelet with hearts, stars and a moon. Add your own charms." },
  { name: "Evil Eye Bracelet", category: "bracelets", style: "Charms", motif: "evil-eye", gems: ["Evil Eye Enamel"], metals: ["Sterling Silver", "Gold Plated"], base: 1599, occasions: ["Everyday", "Just Because"], themes: ["Evil Eye"], collections: ["protection-charms"], blurb: "Adjustable chain with an enamelled nazar at its heart." },
  { name: "Infinity Link Bracelet", category: "bracelets", style: "Layered", motif: "infinity", gems: ["Zircon"], metals: ["Sterling Silver", "Rose Gold Plated"], base: 1899, occasions: ["Anniversary", "Say Thanks"], themes: ["Romantic"], collections: ["love-notes"], blurb: "An infinity link set with zircons, for sisters and best friends." },
  { name: "Men's Curb Bracelet", category: "bracelets", style: "Chains", motif: "plain", gems: ["None"], metals: ["Sterling Silver", "Oxidised Silver"], base: 3999, gender: "men", occasions: ["Everyday", "Party"], collections: ["for-him"], blurb: "Heavy Cuban curb links with a lobster clasp, built to last." },

  // BANGLES
  { name: "Gemstone Kada", category: "bangles", style: "Bangles", motif: "band", gems: ["Ruby", "Emerald", "Sapphire"], metals: ["Sterling Silver", "Gold Plated"], base: 4299, occasions: ["Festive", "Wedding"], themes: ["Traditional"], collections: ["heirloom", "navratna-edit"], blurb: "An open kada set with a row of gemstones, made for festive stacking." },
  { name: "Moon Cuff Bangle", category: "bangles", style: "Cuffs", motif: "moon", gems: ["Moonstone"], metals: ["Sterling Silver"], base: 3199, occasions: ["Everyday", "Party"], themes: ["Celestial"], collections: ["celestial"], blurb: "A sleek open cuff tipped with moonstone crescents." },

  // ANKLETS
  { name: "Ghungroo Anklet", category: "anklets", style: "Traditional", motif: "beads", gems: ["None"], metals: ["Sterling Silver", "Oxidised Silver"], base: 1899, occasions: ["Festive", "Wedding"], themes: ["Traditional"], collections: ["heirloom"], blurb: "Tinkling ghungroo beads on a fine payal chain, sold as a single piece." },
  { name: "Evil Eye Anklet", category: "anklets", style: "Charms", motif: "evil-eye", gems: ["Evil Eye Enamel"], metals: ["Sterling Silver", "Gold Plated"], base: 1499, occasions: ["Everyday"], themes: ["Evil Eye"], collections: ["protection-charms"], blurb: "Dainty chain with dangling nazar charms." },
  { name: "Butterfly Anklet", category: "anklets", style: "Charms", motif: "butterfly", gems: ["Blue Topaz", "Opal"], metals: ["Sterling Silver", "Rose Gold Plated"], base: 1399, occasions: ["Just Because", "Birthday"], themes: ["Butterfly"], collections: ["lotus-garden"], blurb: "Fluttering butterflies along a slim adjustable chain." },

  // CHAINS
  { name: "Box Chain", category: "chains", style: "Basic", motif: "plain", gems: ["None"], metals: ["Sterling Silver", "Gold Plated", "Rose Gold Plated"], base: 1199, gender: "unisex", occasions: ["Everyday"], collections: ["kanak-classics"], blurb: "An 18-inch box chain, the base for any pendant." },
  { name: "Rope Chain for Men", category: "chains", style: "Statement", motif: "plain", gems: ["None"], metals: ["Sterling Silver", "Oxidised Silver"], base: 3499, gender: "men", occasions: ["Everyday", "Party"], collections: ["for-him"], blurb: "A 22-inch diamond-cut rope chain that catches every light." },

  // SETS
  { name: "Bridal Gemstone Set", category: "sets", style: "Statement", motif: "halo", gems: ["Ruby", "Emerald"], metals: ["Gold Plated", "Sterling Silver"], base: 6499, occasions: ["Wedding", "Festive"], themes: ["Traditional"], collections: ["heirloom", "navratna-edit"], blurb: "A matching necklace and earrings set with halo-set gemstones." },
  { name: "Pearl Set", category: "sets", style: "Classic", motif: "drop", gems: ["Pearl"], metals: ["Sterling Silver", "Gold Plated"], base: 4599, occasions: ["Wedding", "Party"], themes: ["Pearl"], collections: ["monsoon-pearls"], blurb: "A pearl drop pendant and earrings in a keepsake box." },
  { name: "Evil Eye Gift Set", category: "sets", style: "Everyday", motif: "evil-eye", gems: ["Evil Eye Enamel"], metals: ["Sterling Silver"], base: 2999, occasions: ["Birthday", "Just Because"], themes: ["Evil Eye"], collections: ["protection-charms"], blurb: "Pendant, studs and bracelet: the protection trio, gift-boxed." },

  // MANGALSUTRA
  { name: "Modern Mangalsutra", category: "mangalsutras", style: "Everyday", motif: "beads", gems: ["Zircon"], metals: ["Sterling Silver", "Gold Plated"], base: 2799, occasions: ["Wedding", "Anniversary"], themes: ["Traditional"], collections: ["heirloom"], blurb: "Black bead chain with a minimal zircon pendant for daily wear." },
  { name: "Solitaire Mangalsutra", category: "mangalsutras", style: "Solitaire", motif: "solitaire", gems: ["Zircon"], metals: ["Rose Gold Plated", "Gold Plated"], base: 3199, occasions: ["Wedding"], themes: ["Traditional"], collections: ["heirloom"], blurb: "A single brilliant solitaire on a twin black bead chain." },

  // NOSE PINS & TOE RINGS
  { name: "Solitaire Nose Pin", category: "nose-pins", style: "Studs", motif: "stud", gems: ["Zircon", "Ruby", "Emerald"], metals: ["Sterling Silver", "Gold Plated"], base: 699, occasions: ["Everyday"], collections: ["kanak-classics"], blurb: "A tiny brilliant stud, the subtlest sparkle." },
  { name: "Floral Nose Pin", category: "nose-pins", style: "Statement", motif: "floral", gems: ["Ruby", "Pearl"], metals: ["Sterling Silver", "Oxidised Silver"], base: 799, occasions: ["Festive"], themes: ["Traditional"], collections: ["heirloom"], blurb: "A five-petal bloom with a centre gemstone." },
  { name: "Classic Toe Rings", category: "toe-rings", style: "Traditional", motif: "band", gems: ["None", "Zircon"], metals: ["Sterling Silver", "Oxidised Silver"], base: 799, occasions: ["Wedding", "Everyday"], themes: ["Traditional"], collections: ["heirloom"], blurb: "An adjustable pair of bichhiya with a carved finish." },
];

const RING_SIZES = ["6", "8", "10", "12", "14", "16", "18", "20"];
const CHAIN_SIZES = ['16"', '18"', '20"'];
const BRACELET_SIZES = ["S (6.5\")", "M (7\")", "L (7.5\")"];

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function metalWord(m: Metal) {
  return m === "Sterling Silver" ? "Silver" : m === "Oxidised Silver" ? "Oxidised Silver" : m.replace(" Plated", "");
}

function sizesFor(c: Category) {
  if (c === "rings") return RING_SIZES;
  if (c === "chains" || c === "pendants" || c === "mangalsutras") return CHAIN_SIZES;
  if (c === "bracelets" || c === "anklets" || c === "bangles") return BRACELET_SIZES;
  return [];
}

function weightFor(c: Category, r: number) {
  const base: Record<Category, [number, number]> = {
    rings: [1.8, 4.5], earrings: [1.5, 6], pendants: [1.2, 3.5], bracelets: [4, 14], anklets: [3, 9], chains: [3, 18],
    sets: [9, 24], mangalsutras: [4, 9], "nose-pins": [0.2, 0.6], "toe-rings": [1.5, 3], bangles: [8, 22],
  };
  const [a, b] = base[c];
  return `${(a + (b - a) * r).toFixed(2)} g`;
}

function dimsFor(c: Category, r: number) {
  const mm = (a: number, b: number) => (a + (b - a) * r).toFixed(1);
  switch (c) {
    case "rings": return `Top face ${mm(6, 14)} mm × ${mm(6, 12)} mm`;
    case "earrings": return `Length ${mm(6, 42)} mm, width ${mm(5, 18)} mm`;
    case "pendants": return `Pendant ${mm(8, 22)} mm × ${mm(6, 16)} mm; chain 18"`;
    case "bracelets": return `Inner length 6.5"–7.5" (adjustable), width ${mm(2, 8)} mm`;
    case "anklets": return `Length 9.5"–10.5" (adjustable)`;
    case "chains": return `Thickness ${mm(1.2, 4)} mm`;
    case "bangles": return `Inner diameter 2.4"–2.8", width ${mm(3, 10)} mm`;
    case "nose-pins": return `Top ${mm(2, 5)} mm, L-wire`;
    case "toe-rings": return `Adjustable, width ${mm(2, 5)} mm`;
    default: return `Pendant ${mm(14, 30)} mm; earrings ${mm(10, 30)} mm`;
  }
}

function build(): Product[] {
  const out: Product[] = [];
  let n = 0;
  const rand = mulberry32(20261201);
  for (const t of T) {
    for (const metal of t.metals) {
      for (const gem of t.gems) {
        // Keep the catalogue a reasonable size: skip some combinations deterministically
        if (t.metals.length * t.gems.length > 4 && rand() < 0.45) continue;
        n++;
        const r = rand();
        const gemWord = gem === "None" || gem === "Evil Eye Enamel" ? "" : `${gem} `;
        const name = `${metalWord(metal)} ${gemWord}${t.name}`.replace(/\s+/g, " ").trim();
        const metalMult = metal === "Gold Plated" ? 1.12 : metal === "Rose Gold Plated" ? 1.08 : 1;
        const gemMult = ["Emerald", "Ruby", "Sapphire"].includes(gem) ? 1.18 : gem === "Pearl" ? 1.1 : 1;
        const price = Math.round((t.base * metalMult * gemMult * (0.9 + r * 0.25)) / 10) * 10 - 1;
        const discount = [0.3, 0.35, 0.4, 0.45, 0.5, 0.55][Math.floor(rand() * 6)];
        const mrp = Math.round(price / (1 - discount) / 10) * 10 - 1;
        const popularity = Math.round(rand() * 1000);
        const daysAgo = Math.floor(rand() * 240);
        const created = new Date(Date.UTC(2026, 10, 30) - daysAgo * 86400000).toISOString();
        const badges: string[] = [];
        if (popularity > 820) badges.push("Bestseller");
        if (daysAgo < 30) badges.push("New");
        if (["Emerald", "Ruby", "Sapphire", "Amethyst", "Garnet", "Citrine", "Blue Topaz", "Moonstone", "Opal", "Pearl"].includes(gem))
          badges.push("Natural Gemstone");
        if (popularity < 80) badges.push("Few left");
        const slug = slugify(name);
        out.push({
          id: `KSG-${String(n).padStart(4, "0")}`,
          sku: `KSG${t.category.slice(0, 2).toUpperCase()}${String(1000 + n)}`,
          slug,
          name,
          category: t.category,
          style: t.style,
          motif: t.motif,
          metal,
          gemstone: gem,
          gemColor: GEM_COLORS[gem],
          price,
          mrp,
          rating: Math.round((4.3 + rand() * 0.7) * 10) / 10,
          reviewCount: Math.round(12 + rand() * 900),
          badges,
          occasions: t.occasions ?? ["Everyday"],
          themes: t.themes ?? [],
          gender: t.gender ?? "women",
          collections: t.collections ?? [],
          sizes: sizesFor(t.category),
          weight: weightFor(t.category, r),
          dimensions: dimsFor(t.category, r),
          description: t.blurb,
          images: [],
          createdAt: created,
          popularity,
          stock: popularity < 80 ? 3 : 25 + Math.round(rand() * 75),
        });
      }
    }
  }
  // Ensure unique slugs
  const seen = new Map<string, number>();
  for (const p of out) {
    const c = seen.get(p.slug) ?? 0;
    seen.set(p.slug, c + 1);
    if (c) p.slug = `${p.slug}-${c + 1}`;
  }
  return out;
}

export const PRODUCTS: Product[] = build();
