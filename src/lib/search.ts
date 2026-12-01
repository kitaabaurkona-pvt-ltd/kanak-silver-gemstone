import type { Product } from "@/lib/types";

/** Pure keyword search shared by the server (/api/search) and the static preview build. */
export function filterProducts(all: Product[], q: string) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return all.filter((p) => {
    const hay = `${p.name} ${p.category} ${p.style} ${p.metal} ${p.gemstone} ${p.themes.join(" ")} ${p.occasions.join(" ")} ${p.gender}`.toLowerCase();
    return terms.every((t) => hay.includes(t.replace(/s$/, "")));
  });
}
