import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BadgeCheck, RefreshCcw, Truck } from "lucide-react";
import CollectionView from "@/components/collection/CollectionView";
import { GridSkeleton } from "@/components/collection/GridSkeleton";
import ProductImage from "@/components/product/ProductImage";
import { COLLECTIONS, getCollection } from "@/lib/catalog";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = COLLECTIONS.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.description } : {};
}

/** Jewel-tone banner gradients for collections without their own tone. */
const PALETTES = [
  ["#4B2A85", "#6B3FA0", "#B07CD8"],
  ["#7A1230", "#9B1B3A", "#D9667E"],
  ["#0E2E63", "#1E4FB8", "#5FA4E8"],
  ["#0A3D2E", "#0F6B4F", "#47B48A"],
  ["#5A3A14", "#94692A", "#D4A756"],
  ["#1B1F3B", "#2B3160", "#6B3FA0"],
];

function paletteFor(slug: string, tone?: string) {
  if (tone) return [tone, `${tone}`, "#B8893B"];
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return PALETTES[h % PALETTES.length];
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const col = await getCollection(slug);
  if (!col) notFound();
  const { products, title, description, tone } = col;
  const [a, b, c] = paletteFor(slug, tone);
  const featured = [...products].sort((x, y) => y.popularity - x.popularity).slice(0, 3);
  const minPrice = products.length ? Math.min(...products.map((p) => p.price)) : 0;

  return (
    <div>
      <section className="relative overflow-hidden text-white" style={{ background: `radial-gradient(120% 140% at 85% 20%, ${c}88 0%, transparent 45%), linear-gradient(120deg, ${a} 0%, ${b} 60%, ${a} 100%)` }}>
        {/* decorative rings and sparkles */}
        <svg className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 animate-spin-slow opacity-20" viewBox="0 0 200 200" aria-hidden>
          <circle cx="100" cy="100" r="96" fill="none" stroke="#fff" strokeWidth="0.5" strokeDasharray="2 5" />
          <circle cx="100" cy="100" r="70" fill="none" stroke="#fff" strokeWidth="0.3" />
        </svg>
        {[
          [8, 70, 0],
          [42, 18, 0.8],
          [58, 80, 1.6],
          [30, 55, 2.2],
        ].map(([x, y, d], k) => (
          <svg key={k} viewBox="0 0 20 20" className="pointer-events-none absolute h-3.5 w-3.5 animate-twinkle" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} aria-hidden>
            <path d="M10 0 Q10 10 20 10 Q10 10 10 20 Q10 10 0 10 Q10 10 10 0Z" fill="#FFF3D1" />
          </svg>
        ))}

        <div className="container-k relative grid items-center gap-6 py-10 md:grid-cols-[1.2fr_1fr] md:py-14">
          <div className="slide-in">
            <nav className="text-xs text-white/70" aria-label="Breadcrumb">
              <Link href="/" className="hover:underline">Home</Link> / <span>{title}</span>
            </nav>
            <h1 className="mt-3 font-display text-4xl font-semibold md:text-6xl">{title}</h1>
            <p className="mt-3 max-w-xl text-sm text-white/80 md:text-base">{description}</p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-white/15 px-3 py-1.5 ring-1 ring-white/25 backdrop-blur">✦ {products.length} designs</span>
              {minPrice > 0 && <span className="rounded-full bg-white/15 px-3 py-1.5 ring-1 ring-white/25 backdrop-blur">From ₹{minPrice.toLocaleString("en-IN")}</span>}
              <span className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 ring-1 ring-white/25 backdrop-blur"><BadgeCheck size={13} /> 925 Hallmarked</span>
              <span className="hidden items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 ring-1 ring-white/25 backdrop-blur sm:flex"><Truck size={13} /> Free shipping ₹999+</span>
              <span className="hidden items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 ring-1 ring-white/25 backdrop-blur sm:flex"><RefreshCcw size={13} /> 30-day returns</span>
            </div>
          </div>
          {featured.length > 0 && (
            <div className="relative hidden h-56 md:block">
              {featured.map((p, i) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  className="absolute overflow-hidden rounded-full shadow-2xl ring-4 ring-white/30 transition-transform duration-500 hover:z-10 hover:scale-110"
                  style={{
                    width: i === 0 ? 210 : 130,
                    height: i === 0 ? 210 : 130,
                    right: i === 0 ? "22%" : i === 1 ? "2%" : "58%",
                    top: i === 0 ? 8 : i === 1 ? 0 : 110,
                  }}
                  aria-label={p.name}
                >
                  <div className="h-full w-full animate-float-slow" style={{ animationDelay: `${i * 0.9}s` }}>
                    <ProductImage p={p} view={i === 0 ? 0 : 1} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
        <div className="h-1 animate-gradient bg-gradient-to-r from-kanak via-white/60 to-kanak bg-[length:200%_auto] opacity-70" />
      </section>
      <div className="pt-6">
        <Suspense fallback={<GridSkeleton />}>
          <CollectionView products={products} />
        </Suspense>
      </div>
    </div>
  );
}
