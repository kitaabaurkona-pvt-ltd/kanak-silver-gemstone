import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { PRODUCTS, GEM_COLORS } from "@/lib/data/products";
import { COLLECTIONS, getCollectionDef } from "@/lib/data/collections";
import type { Gemstone, Product } from "@/lib/types";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Catalogue access layer.
 * - With Supabase configured (NEXT_PUBLIC_SUPABASE_URL + anon key), products come from the `products` table.
 * - Without it, the local seed catalogue in src/lib/data/products.ts is used, so the site always works.
 */

type Row = Record<string, unknown>;

function fromRow(r: Row): Product {
  const gem = (r.gemstone as Gemstone) ?? "None";
  return {
    id: String(r.id),
    slug: String(r.slug),
    sku: String(r.sku ?? r.id),
    name: String(r.name),
    category: r.category as Product["category"],
    style: String(r.style ?? ""),
    motif: (r.motif as Product["motif"]) ?? "plain",
    metal: r.metal as Product["metal"],
    gemstone: gem,
    gemColor: String(r.gem_color ?? GEM_COLORS[gem] ?? "#E5E7EB"),
    price: Number(r.price),
    mrp: Number(r.mrp),
    rating: Number(r.rating ?? 4.8),
    reviewCount: Number(r.review_count ?? 0),
    badges: (r.badges as string[]) ?? [],
    occasions: (r.occasions as string[]) ?? [],
    themes: (r.themes as string[]) ?? [],
    gender: (r.gender as Product["gender"]) ?? "women",
    collections: (r.collections as string[]) ?? [],
    sizes: (r.sizes as string[]) ?? [],
    weight: String(r.weight ?? ""),
    dimensions: String(r.dimensions ?? ""),
    description: String(r.description ?? ""),
    images: (r.images as string[]) ?? [],
    createdAt: String(r.created_at ?? new Date().toISOString()),
    popularity: Number(r.popularity ?? 0),
    stock: Number(r.stock ?? 0),
  };
}

export async function getAllProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  if (!isSupabaseConfigured()) return PRODUCTS;
  try {
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    const { data, error } = await supabase.from("products").select("*").eq("is_active", true).limit(2000);
    if (error || !data?.length) return PRODUCTS;
    return data.map(fromRow);
  } catch {
    return PRODUCTS;
  }
}

export async function getProduct(slug: string) {
  const all = await getAllProducts();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getProductsByIds(ids: string[]) {
  const all = await getAllProducts();
  return all.filter((p) => ids.includes(p.id));
}

export async function getCollection(slug: string) {
  const def = getCollectionDef(slug);
  if (!def) return null;
  const all = await getAllProducts();
  return { ...def, products: all.filter(def.match) };
}

export async function getRail(kind: "bestsellers" | "new" | "gemstone" | "men" | "under-1999", limit = 12) {
  const all = await getAllProducts();
  let list = all;
  if (kind === "bestsellers") list = [...all].sort((a, b) => b.popularity - a.popularity);
  if (kind === "new") list = [...all].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  if (kind === "gemstone") list = all.filter((p) => p.badges.includes("Natural Gemstone")).sort((a, b) => b.popularity - a.popularity);
  if (kind === "men") list = all.filter((p) => p.gender === "men");
  if (kind === "under-1999") list = all.filter((p) => p.price < 2000).sort((a, b) => b.rating - a.rating);
  return list.slice(0, limit);
}

export async function getRelated(p: Product, limit = 10) {
  const all = await getAllProducts();
  return all
    .filter((x) => x.id !== p.id)
    .map((x) => ({
      x,
      score:
        (x.category === p.category ? 3 : 0) +
        (x.gemstone === p.gemstone ? 2 : 0) +
        (x.metal === p.metal ? 1 : 0) +
        x.collections.filter((c) => p.collections.includes(c)).length * 2,
    }))
    .sort((a, b) => b.score - a.score || b.x.popularity - a.x.popularity)
    .slice(0, limit)
    .map((s) => s.x);
}

export async function searchProducts(q: string) {
  const all = await getAllProducts();
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return all.filter((p) => {
    const hay = `${p.name} ${p.category} ${p.style} ${p.metal} ${p.gemstone} ${p.themes.join(" ")} ${p.occasions.join(" ")} ${p.gender}`.toLowerCase();
    return terms.every((t) => hay.includes(t.replace(/s$/, "")));
  });
}

export { COLLECTIONS };
