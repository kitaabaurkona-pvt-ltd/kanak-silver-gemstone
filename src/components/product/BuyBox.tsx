"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BadgeCheck, Check, Copy, Gem, Heart, RefreshCcw, Ruler, Share2, ShieldCheck, ShoppingBag, Star, Tag, Truck, X } from "lucide-react";
import type { Product } from "@/lib/types";
import { COUPONS } from "@/lib/site";
import { deliveryEstimate, discountPct, inr } from "@/lib/format";
import { snap, useHydrated, useShop } from "@/store/shop";

const BADGE_STYLE: Record<string, string> = {
  Bestseller: "bg-gradient-to-r from-kanak-light to-[#f7e7c4] text-kanak-dark",
  New: "bg-gradient-to-r from-sapphire to-amethyst text-white",
  "Natural Gemstone": "bg-gradient-to-r from-jade to-topaz text-white",
  "Few left": "bg-gradient-to-r from-ruby to-rose text-white",
};
const OFFER_TINTS = ["from-butter to-peach", "from-lilac to-sky", "from-mint to-butter"];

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
  const [added, setAdded] = useState(0);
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
    setAdded((n) => n + 1);
    setTimeout(() => setAdded((n) => Math.max(0, n - 1)), 1600);
    if (buyNow) {
      useShop.getState().setCartOpen(false);
      router.push("/checkout");
    }
  };

  return (
    <div className="slide-in">
      <div className="flex flex-wrap gap-2">
        {p.badges.map((b) => (
          <span key={b} className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${BADGE_STYLE[b] ?? "bg-sand text-kanak-dark"}`}>
            {b}
          </span>
        ))}
      </div>
      <h1 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-4xl">{p.name}</h1>
      <div className="mt-2 flex items-center gap-3 text-sm">
        <a href="#reviews" className="flex items-center gap-1 rounded-md bg-gradient-to-r from-jade to-emerald px-2 py-0.5 text-xs font-bold text-white shadow-sm">
          {p.rating} <Star size={11} className="fill-white" />
        </a>
        <a href="#reviews" className="text-muted underline-offset-2 hover:underline">
          {p.reviewCount} reviews
        </a>
        <span className="text-line">|</span>
        <span className="text-xs text-muted">SKU: {p.sku}</span>
      </div>

      <div className="mt-5 flex flex-wrap items-baseline gap-x-3">
        <span className="text-4xl font-bold tracking-tight">{inr(p.price)}</span>
        <span className="text-lg text-muted line-through">{inr(p.mrp)}</span>
        {off > 0 && <span className="animate-pop rounded-full bg-gradient-to-r from-ruby to-rose px-3 py-1 text-xs font-bold text-white shadow-md">{off}% OFF</span>}
      </div>
      <p className="mt-1 text-xs text-muted">MRP inclusive of all taxes</p>

      {best && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-jade/20 bg-gradient-to-r from-mint to-sky px-3 py-2.5 text-sm">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-jade text-white"><Tag size={14} /></span>
          Get it for <b className="text-jade">{inr(best.price)}</b> with code <b>{best.c.code}</b>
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
                className={`min-w-11 rounded-lg border px-3 py-2 text-sm font-medium transition ${size === s ? "scale-105 border-transparent bg-gradient-to-br from-ink to-amethyst text-white shadow-md" : "border-line bg-white hover:-translate-y-0.5 hover:border-kanak hover:text-kanak-dark"}`}
              >
                {s}
              </button>
            ))}
          </div>
          {sizeErr && <p className="mt-2 animate-pop text-xs font-semibold text-ruby">Please select a size to continue.</p>}
          {p.category === "rings" && <p className="mt-2 text-xs text-muted">Not sure? Choose your usual size. Free size exchange within 30 days.</p>}
        </div>
      )}

      {/* CTAs */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={() => doAdd(false)}
          className={`shine flex flex-1 items-center justify-center gap-2 rounded-lg border-[1.5px] py-3.5 font-semibold transition-all duration-300 active:scale-[0.98] ${added ? "border-transparent bg-gradient-to-r from-jade to-emerald text-white" : "border-ink hover:bg-ink hover:text-white"}`}
        >
          {added ? (
            <span key={added} className="flex animate-pop items-center gap-2">
              <Check size={18} /> Added to cart
            </span>
          ) : (
            <>
              <ShoppingBag size={18} /> Add to Cart
            </>
          )}
        </button>
        <button onClick={() => doAdd(true)} className="shine flex-1 rounded-lg bg-gradient-to-r from-ink via-ink-2 to-amethyst py-3.5 font-semibold text-white shadow-lg shadow-amethyst/20 transition hover:shadow-xl hover:shadow-amethyst/30 active:scale-[0.98]">
          Buy Now
        </button>
        <button onClick={() => toggleWish(snap(p))} className={`flex w-14 items-center justify-center rounded-lg border transition ${hydrated && wished ? "border-ruby/30 bg-ruby/5" : "border-line hover:border-ruby/40 hover:bg-ruby/5"}`} aria-label="Wishlist">
          <Heart key={String(hydrated && wished)} size={20} className={hydrated && wished ? "animate-pop fill-ruby text-ruby" : ""} />
        </button>
      </div>
      {p.stock <= 5 && (
        <div className="mt-3">
          <p className="text-xs font-semibold text-ruby">Hurry! Only {p.stock} left in stock.</p>
          <div className="mt-1.5 h-1.5 w-48 overflow-hidden rounded-full bg-ruby/10">
            <div className="h-full rounded-full bg-gradient-to-r from-ruby to-kanak" style={{ width: `${p.stock * 15}%` }} />
          </div>
        </div>
      )}

      {/* Delivery */}
      <div className="mt-6 rounded-xl bg-gradient-to-br from-sky/70 via-white to-lilac/60 p-4 ring-1 ring-sapphire/10">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-sapphire to-topaz text-white"><Truck size={16} /></span> Check delivery date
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
          <button className="rounded-lg bg-sapphire px-4 text-sm font-bold text-white transition hover:bg-ink">Check</button>
        </form>
        {pinToShow &&
          (est ? (
            <ul key={pinToShow} className="slide-in mt-3 space-y-1.5 text-sm">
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
          {COUPONS.map((c, i) => (
            <div key={c.code} className={`relative flex items-center justify-between overflow-hidden rounded-xl bg-gradient-to-r px-4 py-3 ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md ${OFFER_TINTS[i % OFFER_TINTS.length]}`}>
              <span className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-white" />
              <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-white" />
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
                className={`flex items-center gap-1 rounded-md border border-dashed px-2 py-1 text-xs font-bold transition ${copied === c.code ? "border-jade bg-jade text-white" : "border-kanak bg-white/70 text-kanak-dark hover:bg-white"}`}
              >
                {copied === c.code ? <Check size={12} /> : <Copy size={12} />} {copied === c.code ? "Copied!" : c.code}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* USPs */}
      <div className="mt-6 grid grid-cols-4 gap-2 border-y border-line py-5 text-center">
        {[
          [BadgeCheck, "925 Hallmarked", "from-kanak to-kanak-dark"],
          [Gem, "Certified Stones", "from-amethyst to-sapphire"],
          [ShieldCheck, "1-Year Warranty", "from-jade to-topaz"],
          [RefreshCcw, "30-Day Returns", "from-ruby to-rose"],
        ].map(([Icon, l, c]) => {
          const I = Icon as typeof BadgeCheck;
          return (
            <div key={l as string} className="group flex flex-col items-center gap-1.5">
              <span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${c as string}`}>
                <I size={20} />
              </span>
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
        <button onClick={() => doAdd(false)} className={`flex flex-[2] items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold text-white transition ${added ? "bg-gradient-to-r from-jade to-emerald" : "bg-gradient-to-r from-ink to-amethyst"}`}>
          {added ? (
            <>
              <Check size={16} /> Added
            </>
          ) : (
            <>
              <ShoppingBag size={16} /> Add to Cart
            </>
          )}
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
