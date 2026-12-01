"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import type { Product } from "@/lib/types";
import Link from "next/link";
import ProductCard from "@/components/product/ProductCard";
import Reveal from "@/components/ui/Reveal";

const PRICE_RANGES = [
  { label: "Under ₹999", value: "0-999" },
  { label: "₹1,000 – ₹1,999", value: "1000-1999" },
  { label: "₹2,000 – ₹2,999", value: "2000-2999" },
  { label: "₹3,000 – ₹4,999", value: "3000-4999" },
  { label: "₹5,000 & above", value: "5000-99999" },
];

const SORTS = [
  { label: "Featured", value: "featured" },
  { label: "Best Selling", value: "best-selling" },
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Biggest Discount", value: "discount" },
  { label: "Top Rated", value: "rating" },
];

const TYPE_LABEL: Record<string, string> = {
  rings: "Rings", earrings: "Earrings", pendants: "Pendants", bracelets: "Bracelets", anklets: "Anklets", chains: "Chains", sets: "Sets",
  mangalsutras: "Mangalsutras", "nose-pins": "Nose Pins", "toe-rings": "Toe Rings", bangles: "Bangles",
};

type FacetKey = "type" | "gemstone" | "metal" | "style" | "occasion" | "gender";
const FACETS: { key: FacetKey; label: string; get: (p: Product) => string[] }[] = [
  { key: "type", label: "Product Type", get: (p) => [p.category] },
  { key: "gemstone", label: "Gemstone", get: (p) => (p.gemstone === "None" ? [] : [p.gemstone]) },
  { key: "metal", label: "Metal & Plating", get: (p) => [p.metal] },
  { key: "style", label: "Style", get: (p) => [p.style] },
  { key: "occasion", label: "Occasion", get: (p) => p.occasions },
  { key: "gender", label: "Shop For", get: (p) => [p.gender] },
];

const PAGE = 24;

export default function CollectionView({ products }: { products: Product[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [mobileFilters, setMobileFilters] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [limit, setLimit] = useState(PAGE);

  const selected = (k: string) => (sp.get(k) ? sp.get(k)!.split(",") : []);
  const sort = sp.get("sort") ?? "featured";

  const setParam = (k: string, values: string[] | string | null) => {
    const next = new URLSearchParams(sp.toString());
    const v = Array.isArray(values) ? values.join(",") : values;
    if (v) next.set(k, v);
    else next.delete(k);
    setLimit(PAGE);
    router.replace(`${pathname}${next.toString() ? `?${next}` : ""}`, { scroll: false });
  };
  const toggle = (k: string, v: string) => {
    const cur = selected(k);
    setParam(k, cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]);
  };

  const filtered = useMemo(() => {
    const prices = sp.get("price")?.split(",") ?? [];
    let list = products.filter((p) => {
      if (prices.length && !prices.some((r) => { const [a, b] = r.split("-").map(Number); return p.price >= a && p.price <= b; })) return false;
      for (const f of FACETS) {
        const sel = sp.get(f.key)?.split(",") ?? [];
        if (sel.length && !f.get(p).some((v) => sel.includes(v))) return false;
      }
      return true;
    });
    const off = (p: Product) => (p.mrp - p.price) / p.mrp;
    list = [...list];
    switch (sort) {
      case "best-selling": list.sort((a, b) => b.popularity - a.popularity); break;
      case "newest": list.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)); break;
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "discount": list.sort((a, b) => off(b) - off(a)); break;
      case "rating": list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount); break;
      default: list.sort((a, b) => b.popularity * 0.6 + b.rating * 100 - (a.popularity * 0.6 + a.rating * 100));
    }
    return list;
  }, [products, sp, sort]);

  const facetOptions = useMemo(
    () =>
      FACETS.map((f) => {
        const counts = new Map<string, number>();
        products.forEach((p) => f.get(p).forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1)));
        return { ...f, options: [...counts.entries()].sort((a, b) => b[1] - a[1]) };
      }).filter((f) => f.options.length > 1),
    [products],
  );

  const active: { k: string; v: string; label: string }[] = [];
  selected("price").forEach((v) => active.push({ k: "price", v, label: PRICE_RANGES.find((r) => r.value === v)?.label ?? v }));
  FACETS.forEach((f) => selected(f.key).forEach((v) => active.push({ k: f.key, v, label: f.key === "type" ? TYPE_LABEL[v] ?? v : v })));

  const typeOptions = facetOptions.find((f) => f.key === "type");

  const Filters = (
    <div className="space-y-1">
      <FilterGroup title="Price">
        {PRICE_RANGES.map((r) => (
          <Check key={r.value} label={r.label} checked={selected("price").includes(r.value)} onChange={() => toggle("price", r.value)} />
        ))}
      </FilterGroup>
      {facetOptions.map((f) => (
        <FilterGroup key={f.key} title={f.label}>
          {f.options.map(([v, n]) => (
            <Check key={v} label={f.key === "type" ? TYPE_LABEL[v] ?? v : f.key === "gender" ? v[0].toUpperCase() + v.slice(1) : v} count={n} checked={selected(f.key).includes(v)} onChange={() => toggle(f.key, v)} />
          ))}
        </FilterGroup>
      ))}
    </div>
  );

  return (
    <div className="container-k">
      {typeOptions && (
        <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
          {typeOptions.options.map(([v]) => (
            <button
              key={v}
              onClick={() => toggle("type", v)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-sm transition ${selected("type").includes(v) ? "border-transparent bg-gradient-to-r from-ink to-amethyst text-white shadow-md" : "border-line bg-white hover:-translate-y-0.5 hover:border-kanak hover:text-kanak-dark hover:shadow-sm"}`}
            >
              {TYPE_LABEL[v] ?? v}
            </button>
          ))}
        </div>
      )}

      <div className="sticky top-[68px] z-20 -mx-4 mb-6 flex items-center justify-between border-y border-line bg-white px-4 py-3 md:mx-0 md:px-0 lg:top-[113px]">
        <button onClick={() => setMobileFilters(true)} className="flex items-center gap-2 text-sm font-semibold lg:hidden">
          <SlidersHorizontal size={16} /> Filters {active.length > 0 && `(${active.length})`}
        </button>
        <p className="hidden text-sm text-muted lg:block">
          Showing <b className="text-ink">{filtered.length}</b> designs
        </p>
        <div className="relative">
          <button onClick={() => setSortOpen(!sortOpen)} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm">
            <span className="text-muted">Sort by:</span> <b>{SORTS.find((s) => s.value === sort)?.label}</b> <ChevronDown size={14} />
          </button>
          {sortOpen && (
            <ul className="absolute right-0 top-full z-30 mt-1 w-56 overflow-hidden rounded-lg border border-line bg-white shadow-xl">
              {SORTS.map((s) => (
                <li key={s.value}>
                  <button
                    onClick={() => {
                      setParam("sort", s.value === "featured" ? null : s.value);
                      setSortOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-ivory ${s.value === sort ? "font-bold text-kanak-dark" : ""}`}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-[180px] max-h-[calc(100vh-200px)] overflow-y-auto pr-2">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-bold uppercase tracking-widest">Filters</p>
              {active.length > 0 && (
                <button onClick={() => router.replace(pathname, { scroll: false })} className="text-xs font-semibold text-kanak-dark underline">
                  Clear all
                </button>
              )}
            </div>
            {Filters}
          </div>
        </aside>

        <div>
          {active.length > 0 && (
            <div className="mb-5 flex flex-wrap gap-2">
              {active.map((a) => (
                <button key={a.k + a.v} onClick={() => toggle(a.k, a.v)} className="flex animate-pop items-center gap-1.5 rounded-full bg-gradient-to-r from-lilac to-sky px-3 py-1 text-xs font-semibold text-amethyst ring-1 ring-amethyst/20 hover:ring-amethyst/50">
                  {a.label} <X size={12} />
                </button>
              ))}
            </div>
          )}
          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-ivory py-20 text-center">
              <p className="font-display text-2xl">No designs match these filters</p>
              <button onClick={() => router.replace(pathname, { scroll: false })} className="btn-primary mt-4">
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-flow-row-dense grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4">
                {filtered.slice(0, limit).flatMap((p, i) => {
                  const card = (
                    <Reveal key={p.id} delay={(i % 4) * 70}>
                      <ProductCard p={p} priority={i < 4} />
                    </Reveal>
                  );
                  return i === 6 && filtered.length > 10 ? [card, <PromoTile key="promo" />] : [card];
                })}
              </div>
              {filtered.length > limit && (
                <div className="mt-12 flex flex-col items-center gap-3">
                  <p className="text-xs text-muted">
                    Showing {limit} of {filtered.length}
                  </p>
                  <div className="h-1 w-48 overflow-hidden rounded-full bg-line">
                    <div className="h-full rounded-full bg-gradient-to-r from-kanak to-ruby transition-[width] duration-500" style={{ width: `${(limit / filtered.length) * 100}%` }} />
                  </div>
                  <button onClick={() => setLimit(limit + PAGE)} className="shine btn-outline mt-2 hover:border-transparent hover:bg-gradient-to-r hover:from-ink hover:to-amethyst">
                    Load more
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {mobileFilters && (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilters(false)} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-2xl bg-white">
            <div className="flex items-center justify-between border-b border-line p-4">
              <p className="font-display text-xl font-semibold">Filters</p>
              <button onClick={() => setMobileFilters(false)} aria-label="Close filters">
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{Filters}</div>
            <div className="grid grid-cols-2 gap-2 border-t border-line p-4">
              <button onClick={() => router.replace(pathname, { scroll: false })} className="btn-outline">
                Clear all
              </button>
              <button onClick={() => setMobileFilters(false)} className="btn-primary">
                Show {filtered.length} results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-line py-3">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between py-1 text-sm font-semibold">
        {title}
        <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="mt-2 space-y-1.5">{children}</div>}
    </div>
  );
}

function Check({ label, checked, onChange, count }: { label: string; checked: boolean; onChange: () => void; count?: number }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-0.5 text-sm text-ink/80 hover:text-ink">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 accent-[#6b3fa0]" />
      <span className="flex-1">{label}</span>
      {count !== undefined && <span className="text-xs text-muted">{count}</span>}
    </label>
  );
}

/** Colourful offer card that sits inside the product grid (like a magazine ad). */
function PromoTile() {
  return (
    <Reveal dir="zoom" className="col-span-2">
      <Link
        href="/collections/bestsellers"
        className="shine relative flex h-full min-h-56 flex-col justify-center overflow-hidden rounded-xl bg-[linear-gradient(120deg,#6B3FA0,#9B1B3A_55%,#B8893B)] p-6 text-white md:p-8"
      >
        <svg className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 animate-spin-slow opacity-25" viewBox="0 0 200 200" aria-hidden>
          <circle cx="100" cy="100" r="96" fill="none" stroke="#fff" strokeWidth="0.6" strokeDasharray="2 6" />
          <circle cx="100" cy="100" r="64" fill="none" stroke="#fff" strokeWidth="0.4" />
        </svg>
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/80">✦ First order offer</p>
        <p className="mt-2 font-display text-4xl font-semibold leading-tight md:text-5xl">Flat 15% off</p>
        <p className="mt-2 max-w-xs text-sm text-white/85">
          Use code <b className="rounded bg-white/20 px-1.5 py-0.5 tracking-wider">KANAK15</b> at checkout. Free gift box on every order.
        </p>
        <span className="mt-5 inline-flex w-fit items-center gap-1 rounded-full bg-white px-4 py-2 text-xs font-bold text-ink">Shop bestsellers →</span>
      </Link>
    </Reveal>
  );
}
