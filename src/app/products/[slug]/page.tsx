import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Gem, Info, ScrollText, Sparkles, Star, Truck } from "lucide-react";
import Gallery from "@/components/product/Gallery";
import BuyBox from "@/components/product/BuyBox";
import Accordion from "@/components/product/Accordion";
import ProductRail from "@/components/product/ProductRail";
import RecentlyViewed from "@/components/product/RecentlyViewed";
import Reveal from "@/components/ui/Reveal";
import { getAllProducts, getProduct, getRelated } from "@/lib/catalog";
import { ratingBreakdown, reviewsFor } from "@/lib/reviews";
import { SITE } from "@/lib/site";

export async function generateStaticParams() {
  const all = await getAllProducts();
  return all.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  return { title: p.name, description: `${p.description} ${p.metal}${p.gemstone !== "None" ? ` with ${p.gemstone}` : ""}. Shop at ${SITE.name}.` };
}

const AVATAR_COLORS = ["#0F6B4F", "#1E3F8A", "#9B1B3A", "#6B3FA0", "#2F8FC4", "#B8893B"];

const CATEGORY_LABEL: Record<string, string> = {
  rings: "Rings", earrings: "Earrings", pendants: "Pendants", bracelets: "Bracelets", anklets: "Anklets", chains: "Chains", sets: "Sets",
  mangalsutras: "Mangalsutras", "nose-pins": "Nose Pins", "toe-rings": "Toe Rings", bangles: "Bangles",
};

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();
  const [related, all] = await Promise.all([getRelated(p, 12), getAllProducts()]);
  const lookCats = p.category === "rings" ? ["earrings", "pendants"] : p.category === "earrings" ? ["pendants", "rings"] : ["earrings", "rings"];
  const completeTheLook = all.filter((x) => lookCats.includes(x.category) && (x.gemstone === p.gemstone || x.collections.some((c) => p.collections.includes(c)))).slice(0, 10);
  const reviews = reviewsFor(p);
  const breakdown = ratingBreakdown(p);
  const plating = p.metal === "Sterling Silver" ? "Rhodium (anti-tarnish)" : p.metal === "Oxidised Silver" ? "Oxidised finish" : p.metal.replace(" Plated", "") + " plating (micron)";

  const details: [string, string][] = [
    ["Metal", "925 Sterling Silver (BIS Hallmarked)"],
    ["Plating / Finish", plating],
    ["Gemstone", p.gemstone === "None" ? "None" : p.gemstone === "Evil Eye Enamel" ? "Hand-painted enamel with zircon accents" : `Natural ${p.gemstone}${p.badges.includes("Natural Gemstone") ? " (certified)" : ""}`],
    ["Style", p.style],
    ["Weight", p.weight],
    ["Dimensions", p.dimensions],
    ["Closure / Setting", p.category === "earrings" ? "Push-back" : p.category === "rings" ? "Prong / channel setting" : "Lobster clasp"],
    ["SKU", p.sku],
    ["Country of origin", "India (handcrafted in Jaipur)"],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.sku,
    description: p.description,
    brand: { "@type": "Brand", name: SITE.name },
    aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviewCount },
    offers: { "@type": "Offer", priceCurrency: "INR", price: p.price, availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" },
  };

  return (
    <div className="pb-20 md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="container-k pt-5">
        <nav className="mb-5 text-xs text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:underline">Home</Link> /{" "}
          <Link href={`/collections/${p.category}`} className="hover:underline">{CATEGORY_LABEL[p.category]}</Link> /{" "}
          <span className="text-ink">{p.name}</span>
        </nav>
        <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] lg:gap-14">
          <Gallery p={p} />
          <div>
            <BuyBox p={p} />
            <div className="mt-6">
              <Accordion
                items={[
                  {
                    title: "Product Details",
                    icon: <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-ink to-amethyst text-white"><Info size={14} /></span>,
                    content: (
                      <dl className="grid grid-cols-[140px_1fr] gap-y-2">
                        {details.map(([k, v]) => (
                          <div key={k} className="contents">
                            <dt className="text-muted">{k}</dt>
                            <dd className="font-medium">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    ),
                  },
                  {
                    title: "Description",
                    icon: <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-kanak to-kanak-dark text-white"><ScrollText size={14} /></span>,
                    content: (
                      <div className="space-y-2">
                        <p>{p.description}</p>
                        <p>
                          Crafted in 925 sterling silver{p.gemstone !== "None" ? ` and set with ${p.gemstone.toLowerCase()}` : ""}, this piece is finished by hand in our Jaipur workshop and quality-checked twice before it ships. Perfect for{" "}
                          {p.occasions.join(", ").toLowerCase()}.
                        </p>
                      </div>
                    ),
                  },
                  ...(p.badges.includes("Natural Gemstone")
                    ? [
                        {
                          title: "Gemstone Certificate",
                          icon: <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-jade to-topaz text-white"><Gem size={14} /></span>,
                          content: (
                            <p>
                              Each {p.gemstone.toLowerCase()} is natural and comes with a certificate of authenticity from an independent gem-testing laboratory. The certificate is included in the box and can be verified online with your order ID.
                            </p>
                          ),
                        },
                      ]
                    : []),
                  {
                    title: "Care Instructions",
                    icon: <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amethyst to-rose text-white"><Sparkles size={14} /></span>,
                    content: (
                      <ul className="list-disc space-y-1 pl-5">
                        <li>Store in the zip-lock pouch provided to slow tarnishing.</li>
                        <li>Keep away from perfume, sanitiser, lotions and water.</li>
                        <li>Wipe with the Kanak polishing cloth after each wear.</li>
                        <li>Get free lifetime cleaning at any Kanak store.</li>
                      </ul>
                    ),
                  },
                  {
                    title: "Shipping & Returns",
                    icon: <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-sapphire to-topaz text-white"><Truck size={14} /></span>,
                    content: (
                      <ul className="list-disc space-y-1 pl-5">
                        <li>Free shipping on orders above ₹999; ₹79 otherwise.</li>
                        <li>Ships in 24–48 hours. Express delivery in metro cities.</li>
                        <li>30-day easy returns and free size exchange.</li>
                        <li>1-year warranty on plating and stone setting.</li>
                      </ul>
                    ),
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      {completeTheLook.length > 2 && <ProductRail eyebrow="Style it" title="Complete the Look" subtitle="Pieces designed to be worn together" products={completeTheLook} tone="lilac" />}

      {/* Reviews */}
      <section id="reviews" className="scroll-mt-40 bg-gradient-to-b from-white via-butter/50 to-white py-12">
        <div className="container-k">
        <Reveal>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-kanak-dark">✦ Real customers, real sparkle</p>
          <h2 className="section-title mb-8">Customer Reviews</h2>
        </Reveal>
        <div className="grid gap-10 md:grid-cols-[320px_1fr]">
          <Reveal dir="left" className="h-fit rounded-2xl bg-gradient-to-br from-ink via-ink-2 to-amethyst p-6 text-white shadow-xl md:sticky md:top-[140px]">
            <div className="flex items-end gap-2">
              <span className="font-display text-6xl font-semibold">{p.rating}</span>
              <span className="mb-2 text-white/60">/ 5</span>
            </div>
            <div className="mt-1 flex gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={18} className={i < Math.round(p.rating) ? "fill-kanak-light text-kanak-light" : "text-white/30"} />
              ))}
            </div>
            <p className="mt-1 text-sm text-white/70">Based on {p.reviewCount} reviews</p>
            <div className="mt-5 space-y-2">
              {breakdown.map((n, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <span className="w-6">{5 - i}★</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/15">
                    <div className="h-full rounded-full bg-gradient-to-r from-kanak-light to-kanak" style={{ width: `${(n / p.reviewCount) * 100}%` }} />
                  </div>
                  <span className="w-8 text-right text-white/60">{n}</span>
                </div>
              ))}
            </div>
            <Link href={`/account/login?next=/products/${p.slug}%23reviews`} className="shine btn-gold mt-6 w-full">
              Write a review
            </Link>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2">
            {reviews.map((r, i) => (
              <Reveal as="li" key={r.id} delay={(i % 2) * 90} className="card-lift rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line">
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1 rounded bg-gradient-to-r from-jade to-emerald px-1.5 py-0.5 text-[11px] font-bold text-white">
                    {r.rating} <Star size={10} className="fill-white" />
                  </span>
                  <p className="font-semibold">{r.title}</p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">{r.body}</p>
                <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-white" style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}>
                    {r.author[0]}
                  </span>
                  {r.author}, {r.city} · {r.date}
                  {r.verified && (
                    <span className="flex items-center gap-1 text-emerald">
                      <BadgeCheck size={13} /> Verified buyer
                    </span>
                  )}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
        </div>
      </section>

      <ProductRail eyebrow="More like this" title="You May Also Like" products={related} href={`/collections/${p.category}`} tone="blush" autoplay={5000} />
      <RecentlyViewed excludeId={p.id} />
    </div>
  );
}
