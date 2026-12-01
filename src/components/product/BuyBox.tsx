"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BadgeCheck, Check, Copy, Gem, Heart, RefreshCcw, Ruler, Share2, ShieldCheck, Star, Tag, Truck, X } from "lucide-react";
import type { Product } from "@/lib/types";
import { COUPONS } from "@/lib/site";
import { deliveryEstimate, discountPct, inr } from "@/lib/format";
import { snap, useHydrated, useShop } from "@/store/shop";

export default function BuyBox({ p }: { p: Product }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const add = useShop((s) => s.add);
  const toggleWish = useShop((s) => s.toggleWish);
  const wished = useShop((s) => s.wishlist.some((w) => w.id === p.id));
  const pushRecent = useShop((s) => s.pushRecent);
  const savedPin = useShop((s) => s.pincode);
  const setSavedPin = useShop((s) => s.setPincode);
  const [size, setSize] = useState<string | null>(null);
  const [sizeErr, setSizeErr] = useState(false);
  const [pin, setPin] = useState("");
  const [pinChecked, setPinChecked] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [guide, setGuide] = useState(false);
  const off = discountPct(p.price, p.mrp);

  useEffect(() => {
    pushRecent(snap(p));
  }, [p, pushRecent]);

  const pinToShow = pinChecked ?? (hydrated && savedPin ? savedPin : null);
  const est = pinToShow ? deliveryEstimate(pinToShow) : null;
  const best = COUPONS.filter((c) => p.price >= c.min)
    .map((c) => ({ c, price: c.type === "percent" ? Math.round(p.price * (1 - c.value / 100)) : p.price - c.value }))
    .sort((a, b) => a.price - b.price)[0];

  const doAdd = (buyNow = false) => {
    if (p.sizes.length && !size) {
      setSizeErr(true);
      document.getElementById("size-picker")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    add(snap(p), size ?? undefined);
    if (buyNow) {
      useShop.getState().setCartOpen(false);
      router.push("/checkout");
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {p.badges.map((b) => (
          <span key={b} className="rounded-md bg-sand px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-kanak-dark">
            {b}
          </span>
        ))}
      </div>
      <h1 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-4xl">{p.name}</h1>
      <div className="mt-2 flex items-center gap-3 text-sm">
        <a href="#reviews" className="flex items-center gap-1 rounded-md bg-emerald px-2 py-0.5 text-xs font-bold text-white">
          {p.rating} <Star size={11} className="fill-white" />
        </a>
        <a href="#reviews" className="text-muted underline-offset-2 hover:underline">
          {p.reviewCount} reviews
        </a>
        <span className="text-line">|</span>
        <span className="text-xs text-muted">SKU: {p.sku}</span>
      </div>

      <div className="mt-5 flex flex-wrap items-baseline gap-x-3">
        <span className="text-3xl font-bold">{inr(p.price)}</span>
        <span className="text-lg text-muted line-through">{inr(p.mrp)}</span>
        {off > 0 && <span className="rounded-md bg-rose/10 px-2 py-0.5 text-sm font-bold text-rose">{off}% OFF</span>}
      </div>
      <p className="mt-1 text-xs text-muted">MRP inclusive of all taxes</p>

      {best && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-dashed border-emerald/50 bg-emerald/5 px-3 py-2 text-sm">
          <Tag size={16} className="text-emerald" />
          Get it for <b className="text-emerald">{inr(best.price)}</b> with code <b>{best.c.code}</b>
        </div>
      )}

      {/* Sizes */}
      {p.sizes.length > 0 && (
        <div id="size-picker" className="mt-6">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold">
              Select {p.category === "rings" ? "Ring Size" : "Length"}
              {size && <span className="ml-1 font-normal text-muted">: {size}</span>}
            </p>
            <button onClick={() => setGuide(true)} className="flex items-center gap-1 text-xs font-semibold text-kanak-dark underline">
              <Ruler size={14} /> Size guide
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {p.sizes.map((s) => (
              <button
                key={s}
                onClick={() => {
                  setSize(s);
                  setSizeErr(false);
                }}
                className={`min-w-11 rounded-lg border px-3 py-2 text-sm font-medium transition ${size === s ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}
              >
                {s}
              </button>
            ))}
          </div>
          {sizeErr && <p className="mt-2 text-xs font-semibold text-rose">Please select a size to continue.</p>}
          {p.category === "rings" && <p className="mt-2 text-xs text-muted">Not sure? Choose your usual size. Free size exchange within 30 days.</p>}
        </div>
      )}

      {/* CTAs */}
      <div className="mt-6 flex gap-3">
        <button onClick={() => doAdd(false)} className="btn-outline flex-1 py-3.5">
          Add to Cart
        </button>
        <button onClick={() => doAdd(true)} className="btn-primary flex-1 py-3.5">
          Buy Now
        </button>
        <button onClick={() => toggleWish(snap(p))} className="flex w-14 items-center justify-center rounded-lg border border-line hover:border-ink" aria-label="Wishlist">
          <Heart size={20} className={hydrated && wished ? "fill-rose text-rose" : ""} />
        </button>
      </div>
      {p.stock <= 5 && <p className="mt-2 text-xs font-semibold text-rose">Hurry! Only {p.stock} left in stock.</p>}

      {/* Delivery */}
      <div className="mt-6 rounded-xl border border-line p-4">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Truck size={18} className="text-kanak-dark" /> Check delivery date
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (deliveryEstimate(pin)) {
              setPinChecked(pin);
              setSavedPin(pin);
            } else setPinChecked(pin);
          }}
          className="mt-3 flex gap-2"
        >
          <input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} maxLength={6} inputMode="numeric" placeholder={hydrated && savedPin ? savedPin : "Enter 6-digit pincode"} className="input-k" />
          <button className="rounded-lg px-4 text-sm font-bold text-kanak-dark hover:bg-sand">Check</button>
        </form>
        {pinToShow &&
          (est ? (
            <ul className="mt-3 space-y-1.5 text-sm">
              <li className="flex items-center gap-2">
                <Check size={16} className="text-emerald" /> Delivery by <b>{est.date}</b> {est.express && <span className="rounded bg-kanak/10 px-1.5 text-[10px] font-bold text-kanak-dark">EXPRESS</span>}
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} className="text-emerald" /> Cash on Delivery available
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} className="text-emerald" /> Free shipping on orders above ₹999
              </li>
            </ul>
          ) : (
            <p className="mt-2 text-xs text-rose">Please enter a valid 6-digit pincode.</p>
          ))}
      </div>

      {/* Offers */}
      <div className="mt-5">
        <p className="mb-2 text-sm font-semibold">Available offers</p>
        <div className="space-y-2">
          {COUPONS.map((c) => (
            <div key={c.code} className="flex items-center justify-between rounded-lg bg-ivory px-3 py-2.5">
              <div>
                <p className="text-sm font-semibold">{c.title}</p>
                <p className="text-xs text-muted">{c.detail}</p>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(c.code);
                  setCopied(c.code);
                  setTimeout(() => setCopied(null), 1500);
                }}
                className="flex items-center gap-1 rounded-md border border-dashed border-kanak px-2 py-1 text-xs font-bold text-kanak-dark"
              >
                {copied === c.code ? <Check size={12} /> : <Copy size={12} />} {c.code}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* USPs */}
      <div className="mt-6 grid grid-cols-4 gap-2 border-y border-line py-5 text-center">
        {[
          [BadgeCheck, "925 Hallmarked"],
          [Gem, "Certified Stones"],
          [ShieldCheck, "1-Year Warranty"],
          [RefreshCcw, "30-Day Returns"],
        ].map(([Icon, l]) => {
          const I = Icon as typeof BadgeCheck;
          return (
            <div key={l as string} className="flex flex-col items-center gap-1.5">
              <I size={22} className="text-kanak-dark" />
              <span className="text-[11px] font-medium leading-tight">{l as string}</span>
            </div>
          );
        })}
      </div>

      <button
        onClick={() => {
          const url = window.location.href;
          if (navigator.share) navigator.share({ title: p.name, url }).catch(() => {});
          else navigator.clipboard?.writeText(url);
        }}
        className="mt-4 flex items-center gap-2 text-sm text-muted hover:text-ink"
      >
        <Share2 size={16} /> Share this design
      </button>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-white p-3 md:hidden">
        <div className="flex flex-1 flex-col justify-center">
          <span className="text-base font-bold">{inr(p.price)}</span>
          <span className="text-[11px] text-muted line-through">{inr(p.mrp)}</span>
        </div>
        <button onClick={() => doAdd(false)} className="btn-primary flex-[2] py-3 text-sm">
          Add to Cart
        </button>
      </div>

      {guide && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/40 p-4" onClick={() => setGuide(false)}>
          <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-2xl font-semibold">Size guide</h3>
              <button onClick={() => setGuide(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <p className="mb-4 text-sm text-muted">Wrap a strip of paper around your finger, mark where it meets and measure the length in mm. Match it to the circumference below.</p>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-sand text-left">
                  <th className="p-2">Indian size</th>
                  <th className="p-2">Diameter (mm)</th>
                  <th className="p-2">Circumference (mm)</th>
                </tr>
              </thead>
              <tbody>
                {[6, 8, 10, 12, 14, 16, 18, 20].map((s) => (
                  <tr key={s} className="border-b border-line">
                    <td className="p-2 font-semibold">{s}</td>
                    <td className="p-2">{(14.6 + (s - 6) * 0.33).toFixed(1)}</td>
                    <td className="p-2">{((14.6 + (s - 6) * 0.33) * Math.PI).toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link href="/pages/size-guide" className="mt-4 inline-block text-sm font-semibold underline">
              Full size guide →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
