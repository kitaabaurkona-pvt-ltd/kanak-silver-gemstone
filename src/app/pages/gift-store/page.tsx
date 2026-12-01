import type { Metadata } from "next";
import Link from "next/link";
import { GiftingTiles, OccasionTiles } from "@/components/home/Sections";
import ProductRail from "@/components/product/ProductRail";
import { getCollection } from "@/lib/catalog";

export const metadata: Metadata = { title: "Gift Store" };

export default async function GiftStore() {
  const [her, him, anniv] = await Promise.all([getCollection("gifts-for-her"), getCollection("gifts-for-him"), getCollection("anniversary")]);
  return (
    <>
      <section className="bg-gradient-to-br from-blush to-sand">
        <div className="container-k py-14 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-kanak-dark">The Kanak Gift Store</p>
          <h1 className="mt-2 font-display text-5xl font-semibold">Gifts they&apos;ll treasure</h1>
          <p className="mx-auto mt-3 max-w-xl text-ink/70">Every order arrives in a signature Kanak box with a certificate of authenticity. Add a handwritten note at checkout.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {[["For Her", "gifts-for-her"], ["For Him", "gifts-for-him"], ["For Kids", "kids"], ["For Couples", "couple-rings"], ["Personalised", "personalised"]].map(([l, s]) => (
              <Link key={s} href={`/collections/${s}`} className="rounded-full bg-white px-5 py-2 text-sm font-semibold shadow-sm hover:bg-ink hover:text-white">
                {l}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <GiftingTiles />
      <ProductRail title="Gifts for Her" products={(her?.products ?? []).sort((a, b) => b.popularity - a.popularity).slice(0, 12)} href="/collections/gifts-for-her" />
      <OccasionTiles />
      <ProductRail title="Anniversary Picks" products={(anniv?.products ?? []).slice(0, 12)} href="/collections/anniversary" />
      <ProductRail title="Gifts for Him" products={(him?.products ?? []).slice(0, 12)} href="/collections/gifts-for-him" />
    </>
  );
}
