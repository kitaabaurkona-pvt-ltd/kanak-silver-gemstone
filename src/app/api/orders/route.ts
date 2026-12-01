import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getAllProducts } from "@/lib/catalog";
import { computeTotals } from "@/lib/pricing";
import { SITE } from "@/lib/site";
import { createSupabaseServer } from "@/lib/supabase/server";

type Body = {
  lines: { productId: string; size?: string; qty: number }[];
  coupon: string | null;
  giftWrap: boolean;
  giftMessage?: string;
  payment: "cod" | "upi" | "card" | "netbanking";
  contact: { email: string; phone: string };
  address: { name: string; line1: string; line2?: string; city: string; state: string; pincode: string; landmark?: string };
};

/**
 * Creates an order. Prices are re-calculated from the catalogue on the server, so the client can't tamper with totals.
 * - With SUPABASE_SERVICE_ROLE_KEY set, the order is stored in the `orders` and `order_items` tables.
 * - Online payment (UPI/card) should be wired to a gateway such as Razorpay here before going live.
 */
export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const { lines, address, contact } = body;
  if (!Array.isArray(lines) || lines.length === 0 || lines.length > 50) return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  if (!address?.name || !address.line1 || !address.city || !address.state || !/^[1-9][0-9]{5}$/.test(address.pincode ?? ""))
    return NextResponse.json({ error: "Please complete your shipping address." }, { status: 400 });
  if (!/^\S+@\S+\.\S+$/.test(contact?.email ?? "") || !/^[6-9][0-9]{9}$/.test(contact?.phone ?? ""))
    return NextResponse.json({ error: "Please enter a valid email and 10-digit mobile number." }, { status: 400 });

  const catalog = await getAllProducts();
  const items = [];
  for (const l of lines) {
    const p = catalog.find((x) => x.id === l.productId);
    const qty = Math.max(1, Math.min(10, Math.floor(Number(l.qty) || 1)));
    if (!p) return NextResponse.json({ error: "An item in your cart is no longer available." }, { status: 409 });
    if (p.sizes.length && (!l.size || !p.sizes.includes(l.size))) return NextResponse.json({ error: `Please choose a size for ${p.name}.` }, { status: 400 });
    items.push({ product_id: p.id, name: p.name, sku: p.sku, size: l.size ?? null, qty, price: p.price, mrp: p.mrp });
  }
  const t = computeTotals(items, body.coupon, Boolean(body.giftWrap), SITE.freeShippingAbove);
  const orderNumber = `KSG${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`;

  const order = {
    order_number: orderNumber,
    status: body.payment === "cod" ? "confirmed" : "pending_payment",
    payment_method: body.payment,
    email: contact.email,
    phone: contact.phone,
    shipping_address: address,
    gift_wrap: Boolean(body.giftWrap),
    gift_message: body.giftMessage?.slice(0, 300) ?? null,
    coupon_code: t.appliedCoupon,
    subtotal: t.subtotal,
    discount: t.couponDiscount,
    shipping_fee: t.shipping,
    gift_wrap_fee: t.wrap,
    total: t.total,
  };

  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (serviceKey && url) {
    const userClient = await createSupabaseServer();
    const user = userClient ? (await userClient.auth.getUser()).data.user : null;
    const admin = createClient(url, serviceKey, { auth: { persistSession: false } });
    const { data, error } = await admin
      .from("orders")
      .insert({ ...order, user_id: user?.id ?? null })
      .select("id")
      .single();
    if (error) return NextResponse.json({ error: "Could not place order. Please try again." }, { status: 500 });
    const { error: itemsErr } = await admin.from("order_items").insert(items.map((i) => ({ ...i, order_id: data.id })));
    if (itemsErr) return NextResponse.json({ error: "Could not save order items." }, { status: 500 });
  }

  return NextResponse.json({ orderNumber, ...order, items, stored: Boolean(serviceKey && url) });
}
