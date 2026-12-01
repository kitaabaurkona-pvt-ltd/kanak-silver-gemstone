import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

/**
 * Call this after editing products in Supabase so the storefront refreshes:
 *   POST /api/revalidate   with header  x-revalidate-secret: <REVALIDATE_SECRET>
 * You can point a Supabase Database Webhook on the `products` table at this URL.
 */
export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || req.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  revalidateTag("products", "max");
  return NextResponse.json({ ok: true });
}
