import { NextResponse } from "next/server";
import { searchProducts } from "@/lib/catalog";

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") ?? "";
  const results = (await searchProducts(q)).sort((a, b) => b.popularity - a.popularity).slice(0, 6);
  return NextResponse.json(
    results.map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      price: p.price,
      mrp: p.mrp,
      category: p.category,
      motif: p.motif,
      metal: p.metal,
      gemColor: p.gemColor,
      gemstone: p.gemstone,
      images: p.images,
    })),
  );
}
