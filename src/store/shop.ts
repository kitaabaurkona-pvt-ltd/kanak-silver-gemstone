"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/lib/types";
import { COUPONS } from "@/lib/site";
import { computeTotals, GIFT_WRAP_FEE, SHIPPING_FEE } from "@/lib/pricing";

/** Minimal product snapshot so cart/wishlist render instantly without refetching. Prices are re-verified on the server at checkout. */
export type Snap = Pick<
  Product,
  "id" | "slug" | "name" | "price" | "mrp" | "category" | "motif" | "metal" | "gemstone" | "gemColor" | "images" | "rating" | "reviewCount" | "badges"
>;

export const snap = (p: Product): Snap => ({
  id: p.id,
  slug: p.slug,
  name: p.name,
  price: p.price,
  mrp: p.mrp,
  category: p.category,
  motif: p.motif,
  metal: p.metal,
  gemstone: p.gemstone,
  gemColor: p.gemColor,
  images: p.images,
  rating: p.rating,
  reviewCount: p.reviewCount,
  badges: p.badges,
});

export type Line = { key: string; product: Snap; size?: string; qty: number };

type ShopState = {
  lines: Line[];
  wishlist: Snap[];
  recent: Snap[];
  coupon: string | null;
  giftWrap: boolean;
  pincode: string;
  cartOpen: boolean;
  add: (p: Snap, size?: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  toggleWish: (p: Snap) => void;
  pushRecent: (p: Snap) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  setGiftWrap: (v: boolean) => void;
  setPincode: (v: string) => void;
  setCartOpen: (v: boolean) => void;
};

export { GIFT_WRAP_FEE, SHIPPING_FEE };

export function totals(lines: Line[], coupon: string | null, giftWrap: boolean, freeAbove = 999) {
  return computeTotals(lines.map((l) => ({ price: l.product.price, mrp: l.product.mrp, qty: l.qty })), coupon, giftWrap, freeAbove);
}

export const useShop = create<ShopState>()(
  persist(
    (set, get) => ({
      lines: [],
      wishlist: [],
      recent: [],
      coupon: null,
      giftWrap: false,
      pincode: "",
      cartOpen: false,
      add: (p, size, qty = 1) => {
        const key = `${p.id}::${size ?? ""}`;
        const lines = [...get().lines];
        const i = lines.findIndex((l) => l.key === key);
        if (i >= 0) lines[i] = { ...lines[i], qty: Math.min(10, lines[i].qty + qty) };
        else lines.push({ key, product: p, size, qty });
        set({ lines, cartOpen: true });
      },
      setQty: (key, qty) =>
        set({ lines: get().lines.map((l) => (l.key === key ? { ...l, qty: Math.max(1, Math.min(10, qty)) } : l)) }),
      remove: (key) => set({ lines: get().lines.filter((l) => l.key !== key) }),
      clear: () => set({ lines: [], coupon: null, giftWrap: false }),
      toggleWish: (p) => {
        const w = get().wishlist;
        set({ wishlist: w.some((x) => x.id === p.id) ? w.filter((x) => x.id !== p.id) : [p, ...w] });
      },
      pushRecent: (p) => set({ recent: [p, ...get().recent.filter((x) => x.id !== p.id)].slice(0, 12) }),
      applyCoupon: (code) => {
        const c = COUPONS.find((x) => x.code === code.trim().toUpperCase());
        if (!c) return { ok: false, message: "This coupon code is not valid." };
        const { subtotal } = totals(get().lines, null, false);
        if (subtotal < c.min) return { ok: false, message: `Add items worth ₹${c.min - subtotal} more to use ${c.code}.` };
        set({ coupon: c.code });
        return { ok: true, message: `${c.code} applied: ${c.title}` };
      },
      removeCoupon: () => set({ coupon: null }),
      setGiftWrap: (v) => set({ giftWrap: v }),
      setPincode: (v) => set({ pincode: v }),
      setCartOpen: (v) => set({ cartOpen: v }),
    }),
    {
      name: "kanak-shop",
      partialize: (s) => ({ lines: s.lines, wishlist: s.wishlist, recent: s.recent, coupon: s.coupon, giftWrap: s.giftWrap, pincode: s.pincode }),
    },
  ),
);

/** Avoid hydration mismatch for persisted state. */
const noopSubscribe = () => () => {};
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
