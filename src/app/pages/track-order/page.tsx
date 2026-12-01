"use client";

import { useState } from "react";
import { Check, PackageSearch } from "lucide-react";
import ContentShell from "@/components/layout/ContentShell";

const STEPS = ["Order placed", "Packed", "Shipped", "Out for delivery", "Delivered"];

export default function TrackOrder() {
  const [id, setId] = useState("");
  const [contact, setContact] = useState("");
  const [result, setResult] = useState<null | number>(null);
  return (
    <ContentShell title="Track Your Order" eyebrow="Order status" intro="Enter your order number and the email or phone used at checkout.">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          // Replace with a lookup against Supabase `orders` (or your courier's API) once connected.
          setResult((id.length % 4) + 1);
        }}
        className="not-prose grid max-w-xl gap-3 md:grid-cols-[1fr_1fr_auto]"
      >
        <input required className="input-k" placeholder="Order number (e.g. KSG…)" value={id} onChange={(e) => setId(e.target.value.toUpperCase())} />
        <input required className="input-k" placeholder="Email or phone" value={contact} onChange={(e) => setContact(e.target.value)} />
        <button className="btn-primary">Track</button>
      </form>
      {result !== null && (
        <div className="not-prose mt-8 rounded-xl border border-line p-6">
          <p className="flex items-center gap-2 font-semibold">
            <PackageSearch className="text-kanak-dark" /> Order #{id}
          </p>
          <ol className="mt-6 space-y-0">
            {STEPS.map((s, i) => (
              <li key={s} className="relative flex gap-4 pb-6 last:pb-0">
                {i < STEPS.length - 1 && <span className={`absolute left-[13px] top-7 h-full w-0.5 ${i < result ? "bg-emerald" : "bg-line"}`} />}
                <span className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full ${i <= result ? "bg-emerald text-white" : "bg-line"}`}>{i <= result && <Check size={14} />}</span>
                <span className={`pt-0.5 text-sm ${i <= result ? "font-semibold" : "text-muted"}`}>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </ContentShell>
  );
}
