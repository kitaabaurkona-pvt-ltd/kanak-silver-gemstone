"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search, TrendingUp, X } from "lucide-react";
import { SEARCH_CHIPS } from "@/lib/site";
import { inr } from "@/lib/format";
import { loadSearchResults } from "@/lib/preview";
import ProductImage from "@/components/product/ProductImage";
import type { Category, Metal, Motif } from "@/lib/types";

type Hit = { id: string; slug: string; name: string; price: number; mrp: number; category: Category; motif: Motif; metal: Metal; gemColor: string; gemstone: string; images: string[] };

const PLACEHOLDERS = ["Search “Emerald Rings”", "Search “Evil Eye Pendant”", "Search “Pearl Jhumkas”", "Search “Gifts for Her”"];

export default function SearchBox({ onDone, autoFocus = false }: { onDone?: () => void; autoFocus?: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [hits, setHits] = useState<Hit[]>([]);
  const [ph, setPh] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => setPh((v) => (v + 1) % PLACEHOLDERS.length), 3000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (q.trim().length < 2) return;
    let cancelled = false;
    const t = setTimeout(() => {
      loadSearchResults(q)
        .then((r: Hit[]) => {
          if (!cancelled) setHits(r.slice(0, 6));
        })
        .catch(() => {});
    }, 180);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [q]);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const go = (term: string) => {
    if (!term.trim()) return;
    setOpen(false);
    onDone?.();
    router.push(`/search?q=${encodeURIComponent(term.trim())}`);
  };

  const showHits = q.trim().length >= 2 ? hits : [];

  return (
    <div ref={wrap} className="relative w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          go(q);
        }}
        className="flex items-center gap-2 rounded-lg border border-line bg-ivory px-3 py-2.5 focus-within:border-ink"
      >
        <Search size={18} className="text-muted" />
        <input
          autoFocus={autoFocus}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setOpen(true)}
          placeholder={PLACEHOLDERS[ph]}
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          aria-label="Search products"
        />
        {q && (
          <button type="button" onClick={() => setQ("")} aria-label="Clear search">
            <X size={16} className="text-muted" />
          </button>
        )}
      </form>
      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 rounded-xl border border-line bg-white p-4 shadow-xl">
          {showHits.length > 0 ? (
            <ul className="divide-y divide-line">
              {showHits.map((h) => (
                <li key={h.id}>
                  <Link
                    href={`/products/${h.slug}`}
                    onClick={() => {
                      setOpen(false);
                      onDone?.();
                    }}
                    className="flex items-center gap-3 py-2 hover:bg-ivory"
                  >
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md">
                      <ProductImage p={h} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{h.name}</p>
                      <p className="text-xs">
                        <span className="font-semibold">{inr(h.price)}</span> <span className="text-muted line-through">{inr(h.mrp)}</span>
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
              <li>
                <button onClick={() => go(q)} className="w-full pt-3 text-left text-sm font-semibold text-kanak-dark">
                  View all results for “{q}” →
                </button>
              </li>
            </ul>
          ) : (
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                <TrendingUp size={14} /> Trending searches
              </p>
              <div className="flex flex-wrap gap-2">
                {SEARCH_CHIPS.map((c) => (
                  <button key={c} onClick={() => go(c)} className="rounded-full border border-line px-3 py-1.5 text-sm hover:border-ink">
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
