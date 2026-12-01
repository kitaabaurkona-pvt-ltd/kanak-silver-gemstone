"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { CheckCircle2, Package } from "lucide-react";
import { inr } from "@/lib/format";
import type { Line } from "@/store/shop";

type Order = {
  orderNumber: string;
  total: number;
  payment_method: string;
  email: string;
  shipping_address: { name: string; line1: string; city: string; state: string; pincode: string };
  lines: Line[];
};

export default function OrderConfirmed() {
  const raw = useSyncExternalStore(
    () => () => {},
    () => sessionStorage.getItem("kanak-last-order"),
    () => undefined,
  );

  if (raw === undefined) return <div className="min-h-[60vh]" />;
  const order: Order | null = raw ? JSON.parse(raw) : null;
  if (!order)
    return (
      <div className="container-k flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
        <p className="font-display text-3xl">No recent order found</p>
        <Link href="/account" className="btn-primary">
          View my orders
        </Link>
      </div>
    );

  const a = order.shipping_address;
  return (
    <div className="container-k max-w-2xl py-14 text-center">
      <CheckCircle2 size={64} className="mx-auto text-emerald" />
      <h1 className="mt-4 font-display text-4xl font-semibold">Thank you for your order!</h1>
      <p className="mt-2 text-muted">
        Order <b className="text-ink">#{order.orderNumber}</b> is confirmed. We&apos;ve sent the details to {order.email}.
      </p>
      <div className="mt-8 rounded-2xl border border-line p-6 text-left">
        <div className="flex items-center gap-3 border-b border-line pb-4">
          <Package className="text-kanak-dark" />
          <div>
            <p className="text-sm font-semibold">Shipping to {a.name}</p>
            <p className="text-xs text-muted">
              {a.line1}, {a.city}, {a.state} {a.pincode}
            </p>
          </div>
        </div>
        <ul className="divide-y divide-line">
          {order.lines.map((l) => (
            <li key={l.key} className="flex justify-between py-3 text-sm">
              <span>
                {l.product.name} {l.size && <span className="text-muted">· {l.size}</span>} × {l.qty}
              </span>
              <span className="font-semibold">{inr(l.product.price * l.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-line pt-4 font-bold">
          <span>Total paid {order.payment_method === "cod" ? "(on delivery)" : ""}</span>
          <span>{inr(order.total)}</span>
        </div>
      </div>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/pages/track-order" className="btn-outline">
          Track order
        </Link>
        <Link href="/" className="btn-primary">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
