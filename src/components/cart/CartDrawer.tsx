"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { totals, useHydrated, useShop } from "@/store/shop";
import { inr } from "@/lib/format";
import { SITE } from "@/lib/site";
import ProductImage from "@/components/product/ProductImage";

export default function CartDrawer() {
  const hydrated = useHydrated();
  const open = useShop((s) => s.cartOpen);
  const setOpen = useShop((s) => s.setCartOpen);
  const lines = useShop((s) => s.lines);
  const coupon = useShop((s) => s.coupon);
  const giftWrap = useShop((s) => s.giftWrap);
  const setQty = useShop((s) => s.setQty);
  const remove = useShop((s) => s.remove);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!hydrated || !open) return null;
  const t = totals(lines, coupon, giftWrap, SITE.freeShippingAbove);
  const remaining = SITE.freeShippingAbove - t.subtotal;

  return (
    <div className="fixed inset-0 z-[90]">
      <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-2xl font-semibold">Your Cart {t.count > 0 && <span className="text-base font-normal text-muted">({t.count})</span>}</h2>
          <button onClick={() => setOpen(false)} aria-label="Close cart">
            <X size={22} />
          </button>
        </div>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sand">
              <ShoppingBag size={32} className="text-kanak" />
            </div>
            <p className="font-display text-2xl">Your cart is empty</p>
            <p className="text-sm text-muted">Add something that sparkles.</p>
            <Link href="/collections/bestsellers" onClick={() => setOpen(false)} className="btn-primary">
              Shop Bestsellers
            </Link>
          </div>
        ) : (
          <>
            <div className="bg-sand/60 px-5 py-3 text-sm">
              <div className="flex items-center gap-2">
                <Truck size={16} className="text-kanak-dark" />
                {remaining > 0 ? (
                  <span>
                    Add <b>{inr(remaining)}</b> more for <b>FREE shipping</b>
                  </span>
                ) : (
                  <span className="font-semibold text-emerald">You&apos;ve unlocked FREE shipping!</span>
                )}
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
                <div className="h-full rounded-full bg-kanak transition-all" style={{ width: `${Math.min(100, (t.subtotal / SITE.freeShippingAbove) * 100)}%` }} />
              </div>
            </div>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {lines.map((l) => (
                <li key={l.key} className="flex gap-4 py-4">
                  <Link href={`/products/${l.product.slug}`} onClick={() => setOpen(false)} className="h-24 w-24 shrink-0 overflow-hidden rounded-lg">
                    <ProductImage p={l.product} />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link href={`/products/${l.product.slug}`} onClick={() => setOpen(false)} className="line-clamp-2 text-sm font-medium">
                      {l.product.name}
                    </Link>
                    {l.size && <p className="mt-0.5 text-xs text-muted">Size: {l.size}</p>}
                    <p className="mt-1 text-sm">
                      <b>{inr(l.product.price)}</b> <span className="text-xs text-muted line-through">{inr(l.product.mrp)}</span>
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-md border border-line">
                        <button className="p-1.5" onClick={() => setQty(l.key, l.qty - 1)} aria-label="Decrease quantity">
                          <Minus size={14} />
                        </button>
                        <span className="w-7 text-center text-sm">{l.qty}</span>
                        <button className="p-1.5" onClick={() => setQty(l.key, l.qty + 1)} aria-label="Increase quantity">
                          <Plus size={14} />
                        </button>
                      </div>
                      <button onClick={() => remove(l.key)} className="text-muted hover:text-rose" aria-label="Remove item">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line p-5">
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-muted">Subtotal</span>
                <span className="font-semibold">{inr(t.subtotal)}</span>
              </div>
              <p className="mb-4 text-xs text-emerald">You save {inr(t.savings)} on this order</p>
              <div className="grid grid-cols-2 gap-2">
                <Link href="/cart" onClick={() => setOpen(false)} className="btn-outline text-sm">
                  View Cart
                </Link>
                <Link href="/checkout" onClick={() => setOpen(false)} className="btn-primary text-sm">
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
