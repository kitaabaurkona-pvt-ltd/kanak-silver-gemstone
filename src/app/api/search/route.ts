import { NextResponse } from "next/server";
import { searchProducts } from "@/lib/catalog";

/** GET /api/search?q=…  → top 6 suggestions.  Add &all=1 for every match with full product data. */
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const q = params.get("q") ?? "";
  const results = (await searchProducts(q)).sort((a, b) => b.popularity - a.popularity);
  if (params.get("all") === "1") return NextResponse.json(results);
  return NextResponse.json(results.slice(0, 6));
}
