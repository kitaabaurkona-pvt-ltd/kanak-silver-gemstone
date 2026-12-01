import type { MetadataRoute } from "next";
import { getAllProducts, COLLECTIONS } from "@/lib/catalog";
import { PAGES, POLICIES } from "@/lib/data/content";
import { SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAllProducts();
  const u = (p: string) => `${SITE.url}${p}`;
  return [
    { url: u("/"), priority: 1 },
    ...COLLECTIONS.map((c) => ({ url: u(`/collections/${c.slug}`), priority: 0.8 })),
    ...products.map((p) => ({ url: u(`/products/${p.slug}`), priority: 0.7 })),
    ...["store-locator", "faq", "contact", "gift-cards", "gift-store", "collections", "track-order", ...Object.keys(PAGES)].map((s) => ({ url: u(`/pages/${s}`), priority: 0.4 })),
    ...Object.keys(POLICIES).map((s) => ({ url: u(`/policies/${s}`), priority: 0.2 })),
  ];
}
