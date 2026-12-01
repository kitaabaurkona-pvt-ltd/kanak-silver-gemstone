/**
 * True when building the static GitHub Pages preview (no server, no API routes).
 * In that mode search, checkout and account run entirely in the browser.
 */
export const STATIC_PREVIEW = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1";

/** Loads the full catalogue for client-side search: from the bundled seed data in preview, otherwise from the API. */
export async function loadSearchResults(q: string) {
  if (STATIC_PREVIEW) {
    const [{ PRODUCTS }, { filterProducts }] = await Promise.all([import("@/lib/data/products"), import("@/lib/search")]);
    return filterProducts(PRODUCTS, q);
  }
  const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&all=1`);
  return res.json();
}
