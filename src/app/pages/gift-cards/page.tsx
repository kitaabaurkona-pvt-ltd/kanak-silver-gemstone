"use client";

import { useState } from "react";
import { Gift, Mail } from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { inr } from "@/lib/format";

const AMOUNTS = [1000, 2000, 3000, 5000, 10000];
const DESIGNS = [
  { id: "classic", bg: "linear-gradient(135deg,#1B1F3B,#2B3160)", label: "Classic" },
  { id: "gold", bg: "linear-gradient(135deg,#D4A756,#94692a)", label: "Kanak Gold" },
  { id: "blush", bg: "linear-gradient(135deg,#E9B8A8,#B4546A)", label: "Blush" },
  { id: "emerald", bg: "linear-gradient(135deg,#1F8A5B,#0E4A31)", label: "Emerald" },
];

export default function GiftCards() {
  const [amount, setAmount] = useState(2000);
  const [design, setDesign] = useState(DESIGNS[0]);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ to: "", email: "", from: "", note: "" });

  return (
    <div className="container-k py-10">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="md:sticky md:top-[140px] md:self-start">
          <div className="relative aspect-[1.6] overflow-hidden rounded-2xl p-8 text-white shadow-2xl" style={{ background: design.bg }}>
            <div className="flex items-center gap-2">
              <LogoMark className="h-10 w-10" />
              <span className="font-display text-2xl tracking-[0.2em]">KANAK</span>
            </div>
            <p className="absolute bottom-8 left-8 font-display text-5xl font-semibold">{inr(amount)}</p>
            <p className="absolute bottom-9 right-8 text-xs uppercase tracking-[0.3em] text-white/70">Gift Card</p>
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/20" />
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/20" />
          </div>
          <p className="mt-4 text-sm text-muted">Delivered instantly by email · Valid for 12 months · Use online or in store</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-kanak-dark">E-Gift Card</p>
          <h1 className="mt-2 font-display text-4xl font-semibold">Give the gift of choice</h1>
          <p className="mt-2 text-sm text-muted">Not sure what they&apos;d love? Let them pick their own sparkle.</p>
          <p className="mt-6 text-sm font-semibold">Choose a design</p>
          <div className="mt-2 flex gap-3">
            {DESIGNS.map((d) => (
              <button key={d.id} onClick={() => setDesign(d)} className={`h-12 w-20 rounded-lg ring-offset-2 ${design.id === d.id ? "ring-2 ring-ink" : ""}`} style={{ background: d.bg }} aria-label={d.label} />
            ))}
          </div>
          <p className="mt-6 text-sm font-semibold">Choose an amount</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {AMOUNTS.map((a) => (
              <button key={a} onClick={() => setAmount(a)} className={`rounded-lg border px-4 py-2.5 text-sm font-semibold ${amount === a ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}>
                {inr(a)}
              </button>
            ))}
          </div>
          {sent ? (
            <div className="mt-8 rounded-xl bg-emerald/10 p-5 text-sm text-emerald">
              <Mail className="mb-2" /> Gift card checkout will be enabled once payments are connected. We&apos;ve noted your request for {form.to}.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-8 space-y-3"
            >
              <input required placeholder="Recipient's name" className="input-k" value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} />
              <input required type="email" placeholder="Recipient's email" className="input-k" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <input required placeholder="Your name" className="input-k" value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} />
              <textarea rows={3} maxLength={200} placeholder="Add a personal message (optional)" className="input-k" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
              <button className="btn-primary w-full py-4">
                <Gift size={18} /> Buy gift card · {inr(amount)}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
