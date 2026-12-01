"use client";

import { useState } from "react";
import { createSupabaseBrowser } from "@/lib/supabase/client";

export default function ProfileForm({ email, name, phone }: { email: string; name: string; phone: string }) {
  const [form, setForm] = useState({ name, phone });
  const [msg, setMsg] = useState("");
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const sb = createSupabaseBrowser();
        const { error } = (await sb?.auth.updateUser({ data: { full_name: form.name, phone: form.phone } })) ?? {};
        setMsg(error ? error.message : "Profile updated.");
      }}
      className="max-w-lg space-y-4"
    >
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-ink/70">Full name</span>
        <input className="input-k" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-ink/70">Mobile number</span>
        <input className="input-k" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-ink/70">Email</span>
        <input className="input-k bg-ivory" value={email} disabled />
      </label>
      {msg && <p className="text-sm text-emerald">{msg}</p>}
      <button className="btn-primary">Save changes</button>
    </form>
  );
}
