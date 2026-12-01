"use client";

import Link from "next/link";
import { Heart, Lock, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import OrderSummary from "@/components/cart/OrderSummary";
import ProductImage from "@/components/product/ProductImage";
import { discountPct, inr } from "@/lib/format";
import { useHydrated, useShop } from "@/store/shop";

export default function CartPage() {
  const hydrated = useHydrated();
  const lines = useShop((s) => s.lines);
  const setQty = useShop((s) => s.setQty);
  const remove = useShop((s) => s.remove);
  const toggleWish = useShop((s) => s.toggleWish);

  if (!hydrated) return <div className="container-k min-h-[50vh] py-10" />;

  if (lines.length === 0)
    return (
      <div className="container-k flex min-h-[60vh] flex-col items-center justify-center gap-4 py-16 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-sand">
          <ShoppingBag size={40} className="text-kanak" />
        </div>
        <h1 className="font-display text-4xl font-semibold">Your cart is empty</h1>
        <p className="text-muted">Looks like you haven&apos;t added anything yet.</p>
        <div className="flex gap-3">
          <Link href="/collections/bestsellers" className="btn-primary">
            Shop Bestsellers
          </Link>
          <Link href="/wishlist" className="btn-outline">
            View Wishlist
          </Link>
        </div>
      </div>
    );

  return (
    <div className="container-k py-8">
      <h1 className="mb-6 font-display text-4xl font-semibold">Shopping Cart</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <ul className="divide-y divide-line rounded-xl border border-line">
          {lines.map((l) => (
            <li key={l.key} className="flex gap-4 p-4 md:gap-6 md:p-5">
              <Link href={`/products/${l.product.slug}`} className="h-28 w-28 shrink-0 overflow-hidden rounded-lg md:h-36 md:w-36">
                <ProductImage p={l.product} />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-4">
                  <Link href={`/products/${l.product.slug}`} className="font-medium hover:underline">
                    {l.product.name}
                  </Link>
                  <p className="shrink-0 text-right font-bold">{inr(l.product.price * l.qty)}</p>
                </div>
                <p className="mt-1 text-xs text-muted">
                  {l.product.metal}
                  {l.size && ` · Size ${l.size}`}
                </p>
                <p className="mt-1 text-sm">
                  {inr(l.product.price)} <span className="text-xs text-muted line-through">{inr(l.product.mrp)}</span>{" "}
                  <span className="text-xs font-semibold text-emerald">{discountPct(l.product.price, l.product.mrp)}% off</span>
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-4 pt-3">
                  <div className="flex items-center rounded-md border border-line">
                    <button className="p-2" onClick={() => setQty(l.key, l.qty - 1)} aria-label="Decrease">
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{l.qty}</span>
                    <button className="p-2" onClick={() => setQty(l.key, l.qty + 1)} aria-label="Increase">
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      toggleWish(l.product);
                      remove(l.key);
                    }}
                    className="flex items-center gap-1 text-xs font-semibold text-muted hover:text-ink"
                  >
                    <Heart size={14} /> Move to wishlist
                  </button>
                  <button onClick={() => remove(l.key)} className="flex items-center gap-1 text-xs font-semibold text-muted hover:text-rose">
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="lg:sticky lg:top-[130px] lg:self-start">
          <OrderSummary>
            <Link href="/checkout" className="btn-primary mt-4 w-full py-4">
              <Lock size={16} /> Proceed to Checkout
            </Link>
            <p className="mt-3 text-center text-[11px] text-muted">Safe and secure payments · 100% authentic products</p>
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}
