"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import type { User as SbUser } from "@supabase/supabase-js";
import { Heart, LogOut, MapPin, Package, User } from "lucide-react";
import { createSupabaseBrowser } from "@/lib/supabase/client";
import { inr } from "@/lib/format";
import AddressBook from "@/components/account/AddressBook";
import ProfileForm from "@/components/account/ProfileForm";

type Order = { id: string; order_number: string; status: string; total: number; created_at: string; order_items: { name: string; qty: number; size: string | null }[] };

const STATUS: Record<string, string> = {
  pending_payment: "bg-kanak/10 text-kanak-dark",
  confirmed: "bg-ink/10 text-ink",
  shipped: "bg-blue-100 text-blue-800",
  delivered: "bg-emerald/10 text-emerald",
  cancelled: "bg-rose/10 text-rose",
};

const TABS = [
  { id: "orders", label: "My Orders", icon: Package },
  { id: "addresses", label: "Addresses", icon: MapPin },
  { id: "profile", label: "Profile", icon: User },
];

/** Runs in the browser (Supabase session + row-level security), so it works on any host, including static previews. */
function Dashboard() {
  const router = useRouter();
  const tab = useSearchParams().get("tab") ?? "orders";
  const [sb] = useState(() => createSupabaseBrowser());
  const [user, setUser] = useState<SbUser | null | undefined>(undefined);
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    if (!sb) return;
    sb.auth.getUser().then(({ data }) => {
      if (!data.user) router.replace("/account/login?next=/account");
      setUser(data.user);
    });
  }, [sb, router]);

  useEffect(() => {
    if (!sb || !user || tab !== "orders") return;
    sb.from("orders")
      .select("id, order_number, status, total, created_at, order_items(name, qty, size)")
      .order("created_at", { ascending: false })
      .then(({ data }) => setOrders((data as Order[]) ?? []));
  }, [sb, user, tab]);

  if (!sb) {
    return (
      <div className="container-k flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
        <User size={48} className="text-kanak" />
        <h1 className="font-display text-4xl font-semibold">My Account</h1>
        <p className="max-w-md text-sm text-muted">Accounts go live once Supabase is connected. This preview runs without a backend.</p>
        <div className="flex gap-3">
          <Link href="/account/login" className="btn-primary">Log in</Link>
          <Link href="/account/signup" className="btn-outline">Sign up</Link>
        </div>
      </div>
    );
  }
  if (!user) return <div className="min-h-[60vh]" />;

  const name = (user.user_metadata?.full_name as string) || user.email?.split("@")[0];

  return (
    <div className="container-k py-8">
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-ink to-ink-2 p-6 text-white md:p-8">
        <p className="text-sm text-white/70">Welcome back,</p>
        <h1 className="font-display text-4xl font-semibold capitalize">{name}</h1>
        <p className="mt-1 text-sm text-white/70">{user.email}</p>
      </div>
      <div className="grid gap-8 md:grid-cols-[240px_1fr]">
        <nav className="flex gap-2 overflow-x-auto md:flex-col" aria-label="Account sections">
          {TABS.map((t) => (
            <Link key={t.id} href={`/account?tab=${t.id}`} className={`flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold ${tab === t.id ? "bg-ink text-white" : "hover:bg-ivory"}`}>
              <t.icon size={18} /> {t.label}
            </Link>
          ))}
          <Link href="/wishlist" className="flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold hover:bg-ivory">
            <Heart size={18} /> Wishlist
          </Link>
          <button
            onClick={async () => {
              await sb.auth.signOut();
              router.push("/");
              router.refresh();
            }}
            className="flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-semibold text-rose hover:bg-rose/5"
          >
            <LogOut size={18} /> Log out
          </button>
        </nav>
        <div>
          {tab === "orders" &&
            (orders === null ? (
              <div className="h-40 animate-pulse rounded-2xl bg-ivory" />
            ) : orders.length === 0 ? (
              <div className="rounded-2xl bg-ivory py-16 text-center">
                <Package size={40} className="mx-auto text-kanak" />
                <p className="mt-3 font-display text-2xl">No orders yet</p>
                <Link href="/collections/bestsellers" className="btn-primary mt-4">Start shopping</Link>
              </div>
            ) : (
              <ul className="space-y-4">
                {orders.map((o) => (
                  <li key={o.id} className="rounded-xl border border-line p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold">Order #{o.order_number}</p>
                        <p className="text-xs text-muted">Placed on {new Date(o.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${STATUS[o.status] ?? "bg-sand"}`}>{o.status.replace("_", " ")}</span>
                    </div>
                    <ul className="mt-3 text-sm text-ink/80">
                      {o.order_items.map((i, k) => (
                        <li key={k}>
                          {i.name} {i.size && `· ${i.size}`} × {i.qty}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-sm font-bold">Total {inr(o.total)}</p>
                  </li>
                ))}
              </ul>
            ))}
          {tab === "addresses" && <AddressBook />}
          {tab === "profile" && <ProfileForm email={user.email ?? ""} name={(user.user_metadata?.full_name as string) ?? ""} phone={(user.user_metadata?.phone as string) ?? ""} />}
        </div>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <Dashboard />
    </Suspense>
  );
}
