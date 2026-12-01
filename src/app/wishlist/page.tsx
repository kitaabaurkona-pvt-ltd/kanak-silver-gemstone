"use client";

import Link from "next/link";
import { Heart, X } from "lucide-react";
import ProductImage from "@/components/product/ProductImage";
import { discountPct, inr } from "@/lib/format";
import { useHydrated, useShop } from "@/store/shop";

export default function WishlistPage() {
  const hydrated = useHydrated();
  const wishlist = useShop((s) => s.wishlist);
  const toggleWish = useShop((s) => s.toggleWish);
  const add = useShop((s) => s.add);

  if (!hydrated) return <div className="min-h-[50vh]" />;
  return (
    <div className="container-k py-8">
      <h1 className="font-display text-4xl font-semibold">
        My Wishlist <span className="text-xl font-normal text-muted">({wishlist.length})</span>
      </h1>
      {wishlist.length === 0 ? (
        <div className="flex min-h-[45vh] flex-col items-center justify-center gap-4 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blush">
            <Heart size={40} className="text-rose" />
          </div>
          <p className="font-display text-2xl">Your wishlist is empty</p>
          <p className="text-sm text-muted">Tap the heart on any design to save it here.</p>
          <Link href="/collections/bestsellers" className="btn-primary">
            Discover Bestsellers
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
          {wishlist.map((p) => (
            <div key={p.id} className="group relative">
              <Link href={`/products/${p.slug}`} className="block aspect-square overflow-hidden rounded-xl">
                <ProductImage p={p} />
              </Link>
              <button onClick={() => toggleWish(p)} className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow" aria-label="Remove from wishlist">
                <X size={16} />
              </button>
              <p className="mt-3 text-sm">
                <b>{inr(p.price)}</b> <span className="text-xs text-muted line-through">{inr(p.mrp)}</span>{" "}
                <span className="text-xs font-semibold text-emerald">{discountPct(p.price, p.mrp)}% off</span>
              </p>
              <Link href={`/products/${p.slug}`} className="mt-1 line-clamp-2 text-[13px] text-ink/80">
                {p.name}
              </Link>
              {["rings", "pendants", "chains", "mangalsutras", "bracelets", "anklets", "bangles"].includes(p.category) ? (
                <Link href={`/products/${p.slug}`} className="mt-3 block w-full rounded-lg border border-ink py-2 text-center text-[13px] font-semibold hover:bg-ink hover:text-white">
                  Select size
                </Link>
              ) : (
                <button
                  onClick={() => {
                    add(p);
                    toggleWish(p);
                  }}
                  className="mt-3 w-full rounded-lg border border-ink py-2 text-[13px] font-semibold hover:bg-ink hover:text-white"
                >
                  Move to Cart
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
