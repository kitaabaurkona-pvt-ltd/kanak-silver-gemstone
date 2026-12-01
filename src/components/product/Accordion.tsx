"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

/** Accordion with a smooth height animation (CSS grid-rows trick) and a rotating plus icon. */
export default function Accordion({ items, defaultOpen = 0 }: { items: { title: string; content: React.ReactNode; icon?: React.ReactNode }[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.title} className={`transition-colors duration-300 ${isOpen ? "bg-gradient-to-r from-ivory to-transparent" : ""}`}>
            <button onClick={() => setOpen(isOpen ? null : i)} className="group flex w-full items-center justify-between gap-3 px-1 py-4 text-left text-sm font-semibold uppercase tracking-wider" aria-expanded={isOpen}>
              <span className="flex items-center gap-3">
                {it.icon}
                <span className={`transition-colors ${isOpen ? "text-kanak-dark" : "group-hover:text-kanak-dark"}`}>{it.title}</span>
              </span>
              <span className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-gradient-to-br from-kanak to-ruby text-white" : "bg-sand group-hover:bg-kanak-light"}`}>
                <Plus size={15} />
              </span>
            </button>
            <div className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <div className="px-1 pb-5 text-sm leading-relaxed text-ink/80">{it.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
