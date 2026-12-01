"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, Star, X } from "lucide-react";
import type { Product } from "@/lib/types";
import { discountPct, inr } from "@/lib/format";
import { snap, useHydrated, useShop } from "@/store/shop";
import ProductImage from "./ProductImage";

export default function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const hydrated = useHydrated();
  const wished = useShop((s) => s.wishlist.some((w) => w.id === p.id));
  const toggleWish = useShop((s) => s.toggleWish);
  const add = useShop((s) => s.add);
  const [picking, setPicking] = useState(false);
  const off = discountPct(p.price, p.mrp);
  const badge = p.badges.find((b) => b === "Bestseller" || b === "New") ?? (p.badges.includes("Few left") ? "Few left" : null);

  return (
    <div className="group relative flex flex-col">
      <div className="card-lift relative aspect-square overflow-hidden rounded-xl bg-sand">
        <Link href={`/products/${p.slug}`} aria-label={p.name} className="block h-full w-full">
          <div className="h-full w-full transition duration-700 group-hover:scale-105 group-hover:opacity-0">
            <ProductImage p={p} priority={priority} />
          </div>
          <div className="absolute inset-0 scale-110 opacity-0 transition duration-700 group-hover:scale-100 group-hover:opacity-100">
            <ProductImage p={p} view={1} />
          </div>
        </Link>
        {badge && (
          <span className={`absolute left-2.5 top-2.5 rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${badge === "New" ? "bg-gradient-to-r from-sapphire to-amethyst text-white" : badge === "Few left" ? "bg-gradient-to-r from-ruby to-rose text-white" : "bg-gradient-to-r from-kanak-light to-[#f7e7c4] text-kanak-dark"}`}>
            {badge}
          </span>
        )}
        <button
          onClick={() => toggleWish(snap(p))}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm transition hover:scale-110"
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart key={String(hydrated && wished)} size={16} className={hydrated && wished ? "animate-pop fill-ruby text-ruby" : "text-ink"} />
        </button>
        <span className="absolute bottom-2.5 left-2.5 flex items-center gap-1 rounded-md bg-white/90 px-1.5 py-0.5 text-[11px] font-semibold">
          {p.rating} <Star size={11} className="fill-kanak text-kanak" /> <span className="font-normal text-muted">| {p.reviewCount}</span>
        </span>
        {picking && (
          <div className="absolute inset-x-0 bottom-0 animate-fade-up bg-white/95 p-3 backdrop-blur">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold">Select size</p>
              <button onClick={() => setPicking(false)} aria-label="Close">
                <X size={14} />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    add(snap(p), s);
                    setPicking(false);
                  }}
                  className="min-w-9 rounded-md border border-line px-2 py-1 text-xs hover:border-ink hover:bg-ink hover:text-white"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-3">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-[15px] font-bold">{inr(p.price)}</span>
          <span className="text-xs text-muted line-through">{inr(p.mrp)}</span>
          {off > 0 && <span className="rounded bg-mint px-1.5 py-0.5 text-[11px] font-bold text-jade">{off}% OFF</span>}
        </div>
        <Link href={`/products/${p.slug}`} className="mt-1 line-clamp-2 text-[13px] leading-snug text-ink/85 hover:text-ink">
          {p.name}
        </Link>
        <button
          onClick={() => (p.sizes.length ? setPicking(true) : add(snap(p)))}
          className="shine mt-3 w-full rounded-lg border border-ink py-2 text-[13px] font-semibold transition-colors hover:border-transparent hover:bg-gradient-to-r hover:from-ink hover:to-amethyst hover:text-white active:scale-[0.98]"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
