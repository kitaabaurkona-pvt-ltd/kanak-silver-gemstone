"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Banknote, CreditCard, Landmark, Lock, ShieldCheck, Smartphone } from "lucide-react";
import OrderSummary from "@/components/cart/OrderSummary";
import ProductImage from "@/components/product/ProductImage";
import { inr } from "@/lib/format";
import { createSupabaseBrowser } from "@/lib/supabase/client";
import { STATIC_PREVIEW } from "@/lib/preview";
import { SITE } from "@/lib/site";
import { totals, useHydrated, useShop } from "@/store/shop";

const STATES = ["Andhra Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu & Kashmir", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "Uttarakhand", "West Bengal"];

const PAYMENTS = [
  { id: "upi", label: "UPI", sub: "Google Pay, PhonePe, Paytm and more", icon: Smartphone },
  { id: "card", label: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay", icon: CreditCard },
  { id: "netbanking", label: "Net Banking", sub: "All major banks", icon: Landmark },
  { id: "cod", label: "Cash on Delivery", sub: "Pay when your order arrives", icon: Banknote },
] as const;

export default function CheckoutPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const lines = useShop((s) => s.lines);
  const coupon = useShop((s) => s.coupon);
  const giftWrap = useShop((s) => s.giftWrap);
  const clear = useShop((s) => s.clear);
  const savedPin = useShop((s) => s.pincode);
  const [payment, setPayment] = useState<(typeof PAYMENTS)[number]["id"]>("upi");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ email: "", phone: "", name: "", line1: "", line2: "", landmark: "", city: "", state: "", pincode: "", giftMessage: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    const sb = createSupabaseBrowser();
    sb?.auth.getUser().then(({ data }) => {
      if (data.user?.email) setForm((f) => ({ ...f, email: f.email || data.user!.email!, name: f.name || (data.user!.user_metadata?.full_name ?? "") }));
    });
  }, []);

  const [pinTouched, setPinTouched] = useState(false);
  const pincode = pinTouched ? form.pincode : form.pincode || savedPin;

  if (!hydrated) return <div className="container-k min-h-[60vh]" />;
  if (!lines.length)
    return (
      <div className="container-k flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
        <h1 className="font-display text-3xl font-semibold">Your cart is empty</h1>
        <Link href="/collections/bestsellers" className="btn-primary">
          Continue shopping
        </Link>
      </div>
    );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    if (STATIC_PREVIEW) {
      // Static preview has no server: build a demo order in the browser.
      const t = totals(lines, coupon, giftWrap, SITE.freeShippingAbove);
      const demo = { orderNumber: `DEMO${Date.now().toString(36).toUpperCase()}`, total: t.total, payment_method: payment, email: form.email, shipping_address: { name: form.name, line1: form.line1, city: form.city, state: form.state, pincode } };
      sessionStorage.setItem("kanak-last-order", JSON.stringify({ ...demo, lines }));
      clear();
      router.push(`/order-confirmed?order=${demo.orderNumber}`);
      return;
    }
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: lines.map((l) => ({ productId: l.product.id, size: l.size, qty: l.qty })),
          coupon,
          giftWrap,
          giftMessage: form.giftMessage,
          payment,
          contact: { email: form.email.trim(), phone: form.phone.replace(/\D/g, "").slice(-10) },
          address: { name: form.name, line1: form.line1, line2: form.line2, landmark: form.landmark, city: form.city, state: form.state, pincode },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      sessionStorage.setItem("kanak-last-order", JSON.stringify({ ...data, lines }));
      clear();
      router.push(`/order-confirmed?order=${data.orderNumber}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setBusy(false);
    }
  };

  return (
    <div className="container-k py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-4xl font-semibold">Checkout</h1>
        <p className="flex items-center gap-1.5 text-xs text-muted">
          <ShieldCheck size={16} className="text-emerald" /> 100% secure checkout
        </p>
      </div>
      <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_420px]">
        <div className="space-y-6">
          <Section n={1} title="Contact information">
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Email address">
                <input required type="email" className="input-k" value={form.email} onChange={set("email")} autoComplete="email" />
              </Field>
              <Field label="Mobile number">
                <div className="flex">
                  <span className="flex items-center rounded-l-lg border border-r-0 border-line bg-ivory px-3 text-sm">+91</span>
                  <input required inputMode="tel" pattern="[6-9][0-9]{9}" maxLength={10} className="input-k rounded-l-none" value={form.phone} onChange={set("phone")} autoComplete="tel-national" placeholder="10-digit number" />
                </div>
              </Field>
            </div>
            <p className="mt-2 text-xs text-muted">
              Have an account?{" "}
              <Link href="/account/login?next=/checkout" className="font-semibold text-kanak-dark underline">
                Log in
              </Link>{" "}
              for faster checkout and order tracking.
            </p>
          </Section>

          <Section n={2} title="Shipping address">
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Full name" full>
                <input required className="input-k" value={form.name} onChange={set("name")} autoComplete="name" />
              </Field>
              <Field label="House no., building, street" full>
                <input required className="input-k" value={form.line1} onChange={set("line1")} autoComplete="address-line1" />
              </Field>
              <Field label="Area, locality (optional)">
                <input className="input-k" value={form.line2} onChange={set("line2")} autoComplete="address-line2" />
              </Field>
              <Field label="Landmark (optional)">
                <input className="input-k" value={form.landmark} onChange={set("landmark")} />
              </Field>
              <Field label="Pincode">
                <input required pattern="[1-9][0-9]{5}" maxLength={6} inputMode="numeric" className="input-k" value={hydrated ? pincode : ""} onChange={(e) => { setPinTouched(true); set("pincode")(e); }} autoComplete="postal-code" />
              </Field>
              <Field label="City">
                <input required className="input-k" value={form.city} onChange={set("city")} autoComplete="address-level2" />
              </Field>
              <Field label="State" full>
                <select required className="input-k" value={form.state} onChange={set("state")} autoComplete="address-level1">
                  <option value="">Select state</option>
                  {STATES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
            </div>
          </Section>

          {giftWrap && (
            <Section n={3} title="Gift message">
              <textarea maxLength={300} rows={3} className="input-k" placeholder="Write a note. We'll handwrite it on a Kanak card." value={form.giftMessage} onChange={set("giftMessage")} />
            </Section>
          )}

          <Section n={giftWrap ? 4 : 3} title="Payment method">
            <div className="space-y-2">
              {PAYMENTS.map((p) => (
                <label key={p.id} className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${payment === p.id ? "border-ink bg-ivory" : "border-line hover:border-ink/40"}`}>
                  <input type="radio" name="payment" checked={payment === p.id} onChange={() => setPayment(p.id)} className="h-4 w-4 accent-[#1b1f3b]" />
                  <p.icon size={22} className="text-kanak-dark" />
                  <span className="flex-1">
                    <span className="block text-sm font-semibold">{p.label}</span>
                    <span className="block text-xs text-muted">{p.sub}</span>
                  </span>
                </label>
              ))}
            </div>
            {payment !== "cod" && (
              <p className="mt-3 rounded-lg bg-sand px-3 py-2 text-xs text-ink/70">
                You&apos;ll be redirected to our secure payment partner to complete the payment.
              </p>
            )}
          </Section>
        </div>

        <div className="lg:sticky lg:top-[130px] lg:self-start">
          <div className="mb-4 rounded-xl border border-line p-4">
            <p className="mb-3 text-sm font-semibold">Items in your order</p>
            <ul className="space-y-3">
              {lines.map((l) => (
                <li key={l.key} className="flex items-center gap-3">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                    <ProductImage p={l.product} />
                    <span className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-white">{l.qty}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm">{l.product.name}</p>
                    {l.size && <p className="text-xs text-muted">Size {l.size}</p>}
                  </div>
                  <p className="text-sm font-semibold">{inr(l.product.price * l.qty)}</p>
                </li>
              ))}
            </ul>
          </div>
          <OrderSummary>
            {error && <p className="mt-4 rounded-lg bg-rose/10 px-3 py-2 text-sm text-rose">{error}</p>}
            <button disabled={busy} className="btn-primary mt-4 w-full py-4">
              <Lock size={16} /> {busy ? "Placing order…" : payment === "cod" ? "Place Order (COD)" : "Pay & Place Order"}
            </button>
          </OrderSummary>
        </div>
      </form>
    </div>
  );
}

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-line p-5 md:p-6">
      <h2 className="mb-4 flex items-center gap-3 text-lg font-semibold">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-sm text-white">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-xs font-semibold text-ink/70">{label}</span>
      {children}
    </label>
  );
}
