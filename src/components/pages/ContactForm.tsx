"use client";

import { useState } from "react";
import { createSupabaseBrowser } from "@/lib/supabase/client";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", topic: "Order enquiry", message: "" });
  if (sent) return <div className="rounded-xl bg-emerald/10 p-6 text-sm font-semibold text-emerald">Thanks, {form.name.split(" ")[0]}! We&apos;ll get back to you shortly.</div>;
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await createSupabaseBrowser()?.from("contact_messages").insert(form).then(() => {});
        setSent(true);
      }}
      className="grid gap-3 rounded-xl border border-line p-5 md:grid-cols-2"
    >
      <input required placeholder="Your name" className="input-k" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input required type="email" placeholder="Email" className="input-k" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Phone (optional)" className="input-k" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <select className="input-k" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
        {["Order enquiry", "Returns & exchange", "Custom / bulk order", "Product question", "Other"].map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
      <textarea required rows={5} placeholder="How can we help?" className="input-k md:col-span-2" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      <button className="btn-primary md:col-span-2">Send message</button>
    </form>
  );
}
