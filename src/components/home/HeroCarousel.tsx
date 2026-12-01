"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductArt from "@/components/product/ProductArt";
import type { Category, Metal, Motif } from "@/lib/types";

type Slide = {
  eyebrow: string;
  title: string;
  sub: string;
  cta: string;
  href: string;
  bg: string;
  text: "light" | "dark";
  art: { category: Category; motif: Motif; metal: Metal; gemColor: string; gemstone: string }[];
};

const SLIDES: Slide[] = [
  {
    eyebrow: "The Navratna Edit",
    title: "Nine stones.\nInfinite stories.",
    sub: "Certified natural emeralds, rubies and sapphires set in hallmarked 925 silver.",
    cta: "Shop Gemstones",
    href: "/collections/navratna-edit",
    bg: "radial-gradient(120% 120% at 80% 30%, #3B2A6B 0%, #1B1F3B 55%, #11142a 100%)",
    text: "light",
    art: [
      { category: "rings", motif: "halo", metal: "Sterling Silver", gemColor: "#1F8A5B", gemstone: "Emerald" },
      { category: "pendants", motif: "drop", metal: "Gold Plated", gemColor: "#B3173B", gemstone: "Ruby" },
    ],
  },
  {
    eyebrow: "Wedding Season Sale",
    title: "Up to 50% off\nfestive silver",
    sub: "Jhumkas, kadas and bridal sets, gift-boxed with a certificate of authenticity.",
    cta: "Shop the Sale",
    href: "/collections/wedding",
    bg: "linear-gradient(115deg, #F8EBE6 0%, #F3DCCF 50%, #E9C9B5 100%)",
    text: "dark",
    art: [
      { category: "earrings", motif: "jhumka", metal: "Gold Plated", gemColor: "#B3173B", gemstone: "Ruby" },
      { category: "bangles", motif: "band", metal: "Gold Plated", gemColor: "#1F8A5B", gemstone: "Emerald" },
    ],
  },
  {
    eyebrow: "New Collection · Celestial",
    title: "Wear the\nmoonlight",
    sub: "Moonstone crescents and starry halos for the everyday dreamer.",
    cta: "Explore Celestial",
    href: "/collections/celestial",
    bg: "linear-gradient(120deg, #DCE4EF 0%, #EEF0F5 45%, #F7F3EC 100%)",
    text: "dark",
    art: [
      { category: "pendants", motif: "moon", metal: "Sterling Silver", gemColor: "#D8E3EE", gemstone: "Moonstone" },
      { category: "rings", motif: "moon", metal: "Sterling Silver", gemColor: "#CFE6E4", gemstone: "Opal" },
    ],
  },
  {
    eyebrow: "Protection Charms",
    title: "Keep the\ngood vibes in",
    sub: "Our bestselling evil-eye pendants, bracelets and anklets, from ₹1,199.",
    cta: "Shop Evil Eye",
    href: "/collections/evil-eye",
    bg: "linear-gradient(120deg, #173E7A 0%, #1E4FB8 60%, #3A73D6 100%)",
    text: "light",
    art: [
      { category: "pendants", motif: "evil-eye", metal: "Sterling Silver", gemColor: "#2A62C9", gemstone: "Evil Eye Enamel" },
      { category: "bracelets", motif: "evil-eye", metal: "Gold Plated", gemColor: "#2A62C9", gemstone: "Evil Eye Enamel" },
    ],
  },
];

export default function HeroCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel">
      <div className="relative h-[520px] overflow-hidden md:h-[560px]">
        {SLIDES.map((s, idx) => (
          <div
            key={s.title}
            className={`absolute inset-0 transition-opacity duration-700 ${idx === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
            style={{ background: s.bg }}
            aria-hidden={idx !== i}
          >
            <div className="container-k grid h-full items-center gap-6 md:grid-cols-2">
              <div className={`z-10 pt-8 md:pt-0 ${s.text === "light" ? "text-white" : "text-ink"}`}>
                <p className={`mb-4 text-xs font-bold uppercase tracking-[0.3em] ${s.text === "light" ? "text-kanak-light" : "text-kanak-dark"}`}>{s.eyebrow}</p>
                <h1 className="whitespace-pre-line font-display text-5xl font-semibold leading-[0.95] md:text-7xl">{s.title}</h1>
                <p className={`mt-5 max-w-md text-base md:text-lg ${s.text === "light" ? "text-white/80" : "text-ink/70"}`}>{s.sub}</p>
                <div className="mt-8 flex gap-3">
                  <Link href={s.href} className={s.text === "light" ? "btn-gold" : "btn-primary"}>
                    {s.cta}
                  </Link>
                  <Link href="/collections/bestsellers" className={`hidden rounded-lg border px-6 py-3 font-semibold sm:inline-flex ${s.text === "light" ? "border-white/40 text-white hover:bg-white/10" : "border-ink/30 hover:bg-white/50"}`}>
                    Bestsellers
                  </Link>
                </div>
              </div>
              <div className="relative hidden h-full md:block">
                <div className="absolute right-[18%] top-1/2 h-[330px] w-[330px] -translate-y-1/2 overflow-hidden rounded-full shadow-2xl ring-8 ring-white/20">
                  <ProductArt uid={`hero${idx}a`} {...s.art[0]} className="h-full w-full" />
                </div>
                <div className="absolute bottom-10 right-0 h-[200px] w-[200px] overflow-hidden rounded-full shadow-2xl ring-8 ring-white/20">
                  <ProductArt uid={`hero${idx}b`} {...s.art[1]} view={1} className="h-full w-full" />
                </div>
              </div>
              <div className="absolute bottom-16 right-4 h-40 w-40 overflow-hidden rounded-full opacity-90 shadow-xl md:hidden">
                <ProductArt uid={`hero${idx}m`} {...s.art[0]} className="h-full w-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => setI((i - 1 + SLIDES.length) % SLIDES.length)} className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 shadow md:flex" aria-label="Previous slide">
        <ChevronLeft size={20} />
      </button>
      <button onClick={() => setI((i + 1) % SLIDES.length)} className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 shadow md:flex" aria-label="Next slide">
        <ChevronRight size={20} />
      </button>
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        {SLIDES.map((_, idx) => (
          <button key={idx} onClick={() => setI(idx)} className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-kanak" : "w-3 bg-white/70"}`} aria-label={`Go to slide ${idx + 1}`} />
        ))}
      </div>
    </section>
  );
}
