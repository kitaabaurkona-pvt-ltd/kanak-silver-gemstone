import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CollectionView from "@/components/collection/CollectionView";
import { GridSkeleton } from "@/components/collection/GridSkeleton";
import { COLLECTIONS, getCollection } from "@/lib/catalog";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = COLLECTIONS.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.description } : {};
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const col = await getCollection(slug);
  if (!col) notFound();
  const { products, title, description, tone } = col;

  return (
    <div>
      <section className="relative overflow-hidden" style={{ background: tone ? `linear-gradient(120deg, ${tone}, ${tone}cc)` : "linear-gradient(120deg,#F3ECE3,#F8EBE6)" }}>
        <div className={`container-k py-10 md:py-14 ${tone ? "text-white" : ""}`}>
          <nav className={`mb-3 text-xs ${tone ? "text-white/70" : "text-muted"}`} aria-label="Breadcrumb">
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            / <span>{title}</span>
          </nav>
          <h1 className="font-display text-4xl font-semibold md:text-5xl">{title}</h1>
          <p className={`mt-2 max-w-2xl text-sm md:text-base ${tone ? "text-white/80" : "text-ink/70"}`}>{description}</p>
          <p className={`mt-3 text-xs font-semibold uppercase tracking-widest ${tone ? "text-kanak-light" : "text-kanak-dark"}`}>{products.length} designs</p>
        </div>
        <svg className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 opacity-15" viewBox="0 0 48 48" aria-hidden>
          <path d="M24 3 L42 17 L24 45 L6 17 Z M6 17 H42 M16 17 L24 45 L32 17 M16 17 L24 3 L32 17" fill="none" stroke={tone ? "#fff" : "#B8893B"} strokeWidth="0.6" />
        </svg>
      </section>
      <div className="pt-6">
        <Suspense fallback={<GridSkeleton />}>
          <CollectionView products={products} />
        </Suspense>
      </div>
    </div>
  );
}
