"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, Store, User, X, ChevronDown, ChevronRight } from "lucide-react";
import Logo from "./Logo";
import SearchBox from "./SearchBox";
import PincodeWidget from "./PincodeWidget";
import { NAV } from "@/lib/site";
import { useHydrated, useShop } from "@/store/shop";
import ProductArt from "@/components/product/ProductArt";

function CountBadge({ n }: { n: number }) {
  if (!n) return null;
  return <span key={n} className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] animate-pop items-center justify-center rounded-full bg-gradient-to-br from-kanak to-ruby px-1 text-[10px] font-bold text-white shadow">{n}</span>;
}

export default function Header() {
  const hydrated = useHydrated();
  const pathname = usePathname();
  const count = useShop((s) => s.lines.reduce((a, l) => a + l.qty, 0));
  const wish = useShop((s) => s.wishlist.length);
  const setCartOpen = useShop((s) => s.setCartOpen);
  const [mobile, setMobile] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Close menus on route change
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobile(false);
    setActive(null);
    setSearchOpen(false);
  }

  return (
    <header className={`sticky top-0 z-40 bg-white transition-shadow ${scrolled ? "shadow-[0_2px_20px_rgba(27,31,59,0.08)]" : ""}`}>
      <div className="container-k flex h-[68px] items-center gap-4 lg:gap-8">
        <button className="lg:hidden" onClick={() => setMobile(true)} aria-label="Open menu">
          <Menu size={24} />
        </button>
        <Logo />
        <div className="hidden xl:block">
          <PincodeWidget />
        </div>
        <div className="hidden max-w-xl flex-1 md:block">
          <SearchBox />
        </div>
        <nav className="ml-auto flex items-center gap-5" aria-label="Account">
          <button className="md:hidden" onClick={() => setSearchOpen(true)} aria-label="Search">
            <Search size={22} />
          </button>
          <Link href="/pages/store-locator" className="hidden flex-col items-center text-[11px] lg:flex">
            <Store size={21} />
            <span className="mt-0.5">Stores</span>
          </Link>
          <Link href="/account" className="flex flex-col items-center text-[11px]">
            <User size={21} />
            <span className="mt-0.5 hidden lg:block">Account</span>
          </Link>
          <Link href="/wishlist" className="relative flex flex-col items-center text-[11px]">
            <span className="relative">
              <Heart size={21} />
              <CountBadge n={hydrated ? wish : 0} />
            </span>
            <span className="mt-0.5 hidden lg:block">Wishlist</span>
          </Link>
          <button onClick={() => setCartOpen(true)} className="relative flex flex-col items-center text-[11px]" aria-label="Open cart">
            <span className="relative">
              <ShoppingBag size={21} />
              <CountBadge n={hydrated ? count : 0} />
            </span>
            <span className="mt-0.5 hidden lg:block">Cart</span>
          </button>
        </nav>
      </div>

      {/* Desktop mega menu */}
      <div className="hidden border-y border-line lg:block" onMouseLeave={() => setActive(null)}>
        <ul className="container-k flex items-center justify-center gap-1">
          {NAV.map((item, i) => (
            <li key={item.label} onMouseEnter={() => setActive(item.columns ? i : null)}>
              <Link
                href={item.href}
                className={`relative flex items-center gap-1 px-4 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors after:absolute after:inset-x-4 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-kanak after:to-ruby after:transition-transform hover:text-kanak-dark hover:after:scale-x-100 ${active === i ? "text-kanak-dark after:scale-x-100" : ""}`}
              >
                {item.label}
                {item.columns && <ChevronDown size={14} className={`transition-transform ${active === i ? "rotate-180" : ""}`} />}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/pages/gift-cards" className="shine ml-2 rounded-full bg-gradient-to-r from-ruby via-amethyst to-sapphire bg-[length:200%_auto] px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-white animate-gradient">
              Gift Cards
            </Link>
          </li>
        </ul>
        {active !== null && NAV[active].columns && (
          <div className="absolute left-0 right-0 top-full animate-fade-up border-t border-line bg-white shadow-xl">
            <div className="container-k grid grid-cols-[1fr_auto] gap-10 py-8">
              <div className="grid grid-cols-4 gap-8">
                {NAV[active].columns!.map((col) => (
                  <div key={col.title}>
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-kanak-dark">{col.title}</p>
                    <ul className="space-y-2.5">
                      {col.links.map((l) => (
                        <li key={l.label}>
                          <Link href={l.href} className="text-sm text-ink/80 hover:text-ink hover:underline">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {NAV[active].feature && (
                <Link href={NAV[active].feature!.href} className="group relative block w-64 overflow-hidden rounded-xl">
                  <ProductArt uid={`nav-${active}`} category={active === 1 ? "earrings" : active === 2 ? "pendants" : "rings"} motif={active === 1 ? "drop" : active === 2 ? "moon" : "halo"} metal="Sterling Silver" gemColor={active === 1 ? "#F4EEE6" : active === 2 ? "#D8E3EE" : "#1F8A5B"} gemstone={active === 1 ? "Pearl" : active === 2 ? "Moonstone" : "Emerald"} className="h-64 w-64 transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-4 text-white">
                    <p className="font-display text-xl font-semibold">{NAV[active].feature!.title}</p>
                    <p className="text-xs opacity-80">{NAV[active].feature!.caption}</p>
                  </div>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[70] bg-white p-4 md:hidden">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-display text-xl font-semibold">Search</p>
            <button onClick={() => setSearchOpen(false)} aria-label="Close search">
              <X size={22} />
            </button>
          </div>
          <SearchBox autoFocus onDone={() => setSearchOpen(false)} />
        </div>
      )}

      {/* Mobile drawer */}
      {mobile && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobile(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-line p-4">
              <Logo />
              <button onClick={() => setMobile(false)} aria-label="Close menu">
                <X size={22} />
              </button>
            </div>
            <div className="border-b border-line p-4">
              <PincodeWidget />
            </div>
            <ul className="flex-1 overflow-y-auto">
              {NAV.map((item, i) => (
                <li key={item.label} className="border-b border-line">
                  <div className="flex items-center justify-between">
                    <Link href={item.href} className="flex-1 px-4 py-3.5 text-sm font-semibold uppercase tracking-wider">
                      {item.label}
                    </Link>
                    {item.columns && (
                      <button className="px-4 py-3.5" onClick={() => setExpanded(expanded === i ? null : i)} aria-label={`Expand ${item.label}`}>
                        <ChevronRight size={18} className={`transition-transform ${expanded === i ? "rotate-90" : ""}`} />
                      </button>
                    )}
                  </div>
                  {expanded === i && item.columns && (
                    <div className="space-y-4 bg-ivory px-4 py-4">
                      {item.columns.map((col) => (
                        <div key={col.title}>
                          <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-kanak-dark">{col.title}</p>
                          <div className="flex flex-wrap gap-2">
                            {col.links.map((l) => (
                              <Link key={l.label} href={l.href} className="rounded-full border border-line bg-white px-3 py-1.5 text-xs">
                                {l.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ))}
              {[
                ["Gift Cards", "/pages/gift-cards"],
                ["Track Order", "/pages/track-order"],
                ["Store Locator", "/pages/store-locator"],
                ["Contact Us", "/pages/contact"],
              ].map(([l, h]) => (
                <li key={l} className="border-b border-line">
                  <Link href={h} className="block px-4 py-3.5 text-sm">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-2 p-4">
              <Link href="/account/login" className="btn-primary text-sm">
                Log in
              </Link>
              <Link href="/account/signup" className="btn-outline text-sm">
                Sign up
              </Link>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
