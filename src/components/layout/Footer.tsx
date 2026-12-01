import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import Newsletter from "./Newsletter";
import { SITE } from "@/lib/site";

const COLS = [
  {
    title: "Shop",
    links: [
      ["Rings", "/collections/rings"],
      ["Earrings", "/collections/earrings"],
      ["Pendants", "/collections/pendants"],
      ["Bracelets", "/collections/bracelets"],
      ["Anklets", "/collections/anklets"],
      ["Men's Jewellery", "/collections/men"],
      ["Gemstone Jewellery", "/collections/gemstone"],
      ["Gift Cards", "/pages/gift-cards"],
    ],
  },
  {
    title: "Customer Care",
    links: [
      ["Track Your Order", "/pages/track-order"],
      ["Shipping Policy", "/policies/shipping"],
      ["Returns & Exchange", "/policies/returns"],
      ["Ring Size Guide", "/pages/size-guide"],
      ["Jewellery Care", "/pages/jewellery-care"],
      ["FAQs", "/pages/faq"],
      ["Contact Us", "/pages/contact"],
    ],
  },
  {
    title: "About Kanak",
    links: [
      ["Our Story", "/pages/about"],
      ["Store Locator", "/pages/store-locator"],
      ["925 Silver & Certification", "/pages/certification"],
      ["Gemstone Guide", "/pages/gemstone-guide"],
      ["Bulk & Corporate Gifting", "/pages/corporate-gifting"],
      ["Careers", "/pages/careers"],
    ],
  },
  {
    title: "Policies",
    links: [
      ["Privacy Policy", "/policies/privacy"],
      ["Terms of Service", "/policies/terms"],
      ["Refund Policy", "/policies/refund"],
      ["Warranty", "/policies/warranty"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 bg-[radial-gradient(120%_80%_at_0%_0%,#3B2A6B_0%,#1B1F3B_45%,#0F1228_100%)] text-white">
      <div className="h-1 animate-gradient bg-gradient-to-r from-kanak via-ruby via-40% to-sapphire bg-[length:200%_auto]" />
      <div className="border-b border-white/10">
        <div className="container-k grid items-center gap-6 py-10 md:grid-cols-2">
          <div>
            <p className="font-display text-3xl font-semibold">Join the Kanak circle</p>
            <p className="mt-1 text-sm text-white/70">Early access to new drops, members-only offers and styling notes. Get 10% off your first order.</p>
          </div>
          <Newsletter />
        </div>
      </div>
      <div className="container-k grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Handcrafted 925 sterling silver and certified natural gemstone jewellery, made in Jaipur and loved across India.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-white/80">
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 text-kanak-light" /> {SITE.phone}</li>
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 text-kanak-light" /> {SITE.email}</li>
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-kanak-light" /> {SITE.address}</li>
          </ul>
          <div className="mt-5 flex gap-3">
            {Object.entries(SITE.social).map(([k, v]) => (
              <a key={k} href={v} target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-xs uppercase hover:border-kanak-light hover:text-kanak-light" aria-label={k}>
                {k.slice(0, 2)}
              </a>
            ))}
          </div>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-kanak-light">{c.title}</p>
            <ul className="space-y-2.5">
              {c.links.map(([l, h]) => (
                <li key={l}>
                  <Link href={h} className="text-sm text-white/75 hover:text-white">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-k flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/60 md:flex-row">
          <p>© 2026 {SITE.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-2">
            {["UPI", "VISA", "Mastercard", "RuPay", "Net Banking", "COD"].map((p) => (
              <span key={p} className="rounded border border-white/20 px-2 py-1 text-[10px] font-semibold tracking-wider text-white/80">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
