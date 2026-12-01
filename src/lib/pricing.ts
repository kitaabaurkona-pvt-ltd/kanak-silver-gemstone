import { COUPONS } from "@/lib/site";

export const GIFT_WRAP_FEE = 49;
export const SHIPPING_FEE = 79;

/** Single source of truth for order maths, used by the cart UI and re-run on the server when an order is placed. */
export function computeTotals(items: { price: number; mrp: number; qty: number }[], coupon: string | null, giftWrap: boolean, freeAbove = 999) {
  const subtotal = items.reduce((s, l) => s + l.price * l.qty, 0);
  const mrpTotal = items.reduce((s, l) => s + l.mrp * l.qty, 0);
  const c = COUPONS.find((x) => x.code === coupon);
  let couponDiscount = 0;
  if (c && subtotal >= c.min) couponDiscount = c.type === "percent" ? Math.round((subtotal * c.value) / 100) : c.value;
  const shipping = items.length === 0 || subtotal >= freeAbove ? 0 : SHIPPING_FEE;
  const wrap = giftWrap && items.length ? GIFT_WRAP_FEE : 0;
  const total = Math.max(0, subtotal - couponDiscount + shipping + wrap);
  const count = items.reduce((s, l) => s + l.qty, 0);
  return { subtotal, mrpTotal, savings: mrpTotal - subtotal + couponDiscount, couponDiscount, shipping, wrap, total, count, appliedCoupon: couponDiscount > 0 ? c!.code : null };
}
