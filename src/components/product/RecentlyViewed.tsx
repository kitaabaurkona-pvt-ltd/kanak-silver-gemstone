"use client";

import Link from "next/link";
import { useHydrated, useShop } from "@/store/shop";
import { inr } from "@/lib/format";
import ProductImage from "./ProductImage";

export default function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const hydrated = useHydrated();
  const recent = useShop((s) => s.recent);
  const list = recent.filter((r) => r.id !== excludeId).slice(0, 8);
  if (!hydrated || list.length < 2) return null;
  return (
    <section className="container-k py-10">
      <h2 className="section-title mb-6">Recently Viewed</h2>
      <div className="no-scrollbar flex gap-4 overflow-x-auto">
        {list.map((p) => (
          <Link key={p.id} href={`/products/${p.slug}`} className="w-36 shrink-0 md:w-44">
            <div className="aspect-square overflow-hidden rounded-xl">
              <ProductImage p={p} />
            </div>
            <p className="mt-2 line-clamp-1 text-xs">{p.name}</p>
            <p className="text-sm font-semibold">{inr(p.price)}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
