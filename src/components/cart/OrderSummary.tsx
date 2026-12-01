"use client";

import { useState } from "react";
import { Check, Gift, Tag, X } from "lucide-react";
import { COUPONS, SITE } from "@/lib/site";
import { inr } from "@/lib/format";
import { GIFT_WRAP_FEE, totals, useShop } from "@/store/shop";

export default function OrderSummary({ children }: { children?: React.ReactNode }) {
  const lines = useShop((s) => s.lines);
  const coupon = useShop((s) => s.coupon);
  const giftWrap = useShop((s) => s.giftWrap);
  const applyCoupon = useShop((s) => s.applyCoupon);
  const removeCoupon = useShop((s) => s.removeCoupon);
  const setGiftWrap = useShop((s) => s.setGiftWrap);
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; message: string } | null>(null);
  const t = totals(lines, coupon, giftWrap, SITE.freeShippingAbove);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-line p-5">
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <Tag size={16} className="text-kanak-dark" /> Apply coupon
        </p>
        {coupon ? (
          <div className="flex items-center justify-between rounded-lg bg-emerald/10 px-3 py-2.5 text-sm">
            <span className="flex items-center gap-2 font-semibold text-emerald">
              <Check size={16} /> {coupon} applied
            </span>
            <button onClick={removeCoupon} aria-label="Remove coupon">
              <X size={16} />
            </button>
          </div>
        ) : (
          <>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setMsg(applyCoupon(code));
              }}
              className="flex gap-2"
            >
              <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Enter coupon code" className="input-k uppercase" />
              <button className="btn-primary px-4 text-sm">Apply</button>
            </form>
            {msg && <p className={`mt-2 text-xs ${msg.ok ? "text-emerald" : "text-rose"}`}>{msg.message}</p>}
            <div className="mt-3 space-y-2">
              {COUPONS.map((c) => (
                <button key={c.code} onClick={() => setMsg(applyCoupon(c.code))} className="flex w-full items-center justify-between rounded-lg border border-dashed border-line px-3 py-2 text-left hover:border-kanak">
                  <span>
                    <span className="block text-xs font-bold text-kanak-dark">{c.code}</span>
                    <span className="block text-xs text-muted">{c.detail}</span>
                  </span>
                  <span className="text-xs font-semibold">Apply</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-line p-4">
        <input type="checkbox" checked={giftWrap} onChange={(e) => setGiftWrap(e.target.checked)} className="h-4 w-4 accent-[#1b1f3b]" />
        <Gift size={18} className="text-rose" />
        <span className="flex-1 text-sm">
          <b>Add gift wrap and message</b>
          <span className="block text-xs text-muted">Premium box, ribbon and a handwritten note</span>
        </span>
        <span className="text-sm font-semibold">{inr(GIFT_WRAP_FEE)}</span>
      </label>

      <div className="rounded-xl bg-ivory p-5">
        <p className="mb-4 font-display text-xl font-semibold">Order Summary</p>
        <dl className="space-y-2.5 text-sm">
          <Row k={`Total MRP (${t.count} item${t.count === 1 ? "" : "s"})`} v={inr(t.mrpTotal)} />
          <Row k="Discount on MRP" v={`− ${inr(t.mrpTotal - t.subtotal)}`} green />
          {t.couponDiscount > 0 && <Row k={`Coupon (${coupon})`} v={`− ${inr(t.couponDiscount)}`} green />}
          {t.wrap > 0 && <Row k="Gift wrap" v={inr(t.wrap)} />}
          <Row k="Shipping" v={t.shipping ? inr(t.shipping) : "FREE"} green={!t.shipping} />
          <div className="border-t border-line pt-3">
            <Row k="Total Amount" v={inr(t.total)} bold />
          </div>
        </dl>
        <p className="mt-3 rounded-lg bg-emerald/10 px-3 py-2 text-center text-xs font-semibold text-emerald">You save {inr(t.savings)} on this order 🎉</p>
        {children}
      </div>
    </div>
  );
}

function Row({ k, v, green, bold }: { k: string; v: string; green?: boolean; bold?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? "text-base font-bold" : ""}`}>
      <dt className={bold ? "" : "text-muted"}>{k}</dt>
      <dd className={green ? "font-semibold text-emerald" : "font-medium"}>{v}</dd>
    </div>
  );
}
