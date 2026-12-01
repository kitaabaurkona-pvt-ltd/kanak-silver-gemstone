"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export default function Accordion({ items, defaultOpen = 0 }: { items: { title: string; content: React.ReactNode }[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it, i) => (
        <div key={it.title}>
          <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold uppercase tracking-wider" aria-expanded={open === i}>
            {it.title}
            {open === i ? <Minus size={16} /> : <Plus size={16} />}
          </button>
          {open === i && <div className="animate-fade-up pb-5 text-sm leading-relaxed text-ink/80">{it.content}</div>}
        </div>
      ))}
    </div>
  );
}
