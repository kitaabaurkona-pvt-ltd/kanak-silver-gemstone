"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import ProductArt from "@/components/product/ProductArt";
import type { Category, Metal, Motif } from "@/lib/types";

type Slide = {
  eyebrow: string;
  title: string;
  sub: string;
  cta: string;
  href: string;
  bg: string;
  glow: string;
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
    bg: "radial-gradient(120% 120% at 80% 30%, #4B2A85 0%, #1B1F3B 55%, #0F1228 100%)",
    glow: "#8E5BB5",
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
    bg: "linear-gradient(115deg, #7A1230 0%, #9B1B3A 45%, #C2475E 100%)",
    glow: "#F1B6A0",
    text: "light",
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
    bg: "linear-gradient(120deg, #D5E2F3 0%, #EEF0F8 45%, #F8F1E6 100%)",
    glow: "#9FC2EA",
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
    bg: "linear-gradient(120deg, #0E2E63 0%, #1E4FB8 60%, #3A86E0 100%)",
    glow: "#7CC4F5",
    text: "light",
    art: [
      { category: "pendants", motif: "evil-eye", metal: "Sterling Silver", gemColor: "#2A62C9", gemstone: "Evil Eye Enamel" },
      { category: "bracelets", motif: "evil-eye", metal: "Gold Plated", gemColor: "#2A62C9", gemstone: "Evil Eye Enamel" },
    ],
  },
  {
    eyebrow: "Emerald Season",
    title: "Green is the\nnew gold",
    sub: "May's birthstone, hand-set in silver. Halos, solitaires and tennis bracelets.",
    cta: "Shop Emeralds",
    href: "/collections/gemstone?gemstone=Emerald",
    bg: "linear-gradient(120deg, #0A3D2E 0%, #0F6B4F 55%, #2E9C74 100%)",
    glow: "#7FE0B5",
    text: "light",
    art: [
      { category: "bracelets", motif: "tennis", metal: "Sterling Silver", gemColor: "#1F8A5B", gemstone: "Emerald" },
      { category: "earrings", motif: "stud", metal: "Gold Plated", gemColor: "#1F8A5B", gemstone: "Emerald" },
    ],
  },
];

const DURATION = 6000;
const SPARKLES = [
  [12, 18, 0], [28, 72, 0.6], [46, 12, 1.2], [62, 82, 0.3], [78, 26, 1.6], [88, 64, 0.9], [36, 40, 2.1], [70, 50, 1.4],
];

export default function HeroCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const touch = useRef<number | null>(null);
  const n = SLIDES.length;
  const stopped = paused || hover;

  useEffect(() => {
    if (stopped) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), DURATION);
    return () => clearTimeout(t);
  }, [i, stopped, n]);

  return (
    <section
      className="relative overflow-hidden"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) setI((v) => (v + (dx < 0 ? 1 : -1) + n) % n);
        touch.current = null;
      }}
      aria-roledescription="carousel"
      aria-label="Featured collections"
    >
      <div className="flex h-[540px] transition-transform duration-[900ms] ease-[cubic-bezier(0.7,0,0.2,1)] md:h-[580px]" style={{ transform: `translateX(-${i * 100}%)` }}>
        {SLIDES.map((s, idx) => {
          const active = idx === i;
          const light = s.text === "light";
          return (
            <div key={s.title} className="relative h-full w-full shrink-0 overflow-hidden" style={{ background: s.bg }} aria-hidden={!active}>
              {/* glow + rings */}
              <div className="pointer-events-none absolute -right-24 top-1/2 h-[620px] w-[620px] -translate-y-1/2 rounded-full opacity-40 blur-3xl" style={{ background: s.glow }} />
              <svg className="pointer-events-none absolute right-[8%] top-1/2 hidden h-[520px] w-[520px] -translate-y-1/2 animate-spin-slow opacity-30 md:block" viewBox="0 0 200 200" aria-hidden>
                <circle cx="100" cy="100" r="96" fill="none" stroke={light ? "#fff" : "#B8893B"} strokeWidth="0.4" strokeDasharray="1 4" />
                <circle cx="100" cy="100" r="80" fill="none" stroke={light ? "#fff" : "#B8893B"} strokeWidth="0.3" />
              </svg>
              {SPARKLES.map(([x, y, d], k) => (
                <svg key={k} viewBox="0 0 20 20" className="pointer-events-none absolute h-4 w-4 animate-twinkle" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} aria-hidden>
                  <path d="M10 0 Q10 10 20 10 Q10 10 10 20 Q10 10 0 10 Q10 10 10 0Z" fill={light ? "#FFF3D1" : "#B8893B"} />
                </svg>
              ))}

              <div className="container-k relative grid h-full items-center gap-6 md:grid-cols-2">
                <div key={active ? `on-${i}` : "off"} className={`z-10 pt-6 md:pt-0 ${active ? "slide-in" : "opacity-0"} ${light ? "text-white" : "text-ink"}`}>
                  <p className={`mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.28em] ${light ? "bg-white/10 text-kanak-light ring-1 ring-white/20" : "bg-white/70 text-kanak-dark ring-1 ring-kanak/20"}`}>
                    ✦ {s.eyebrow}
                  </p>
                  <h1 className="whitespace-pre-line font-display text-5xl font-semibold leading-[0.95] md:text-7xl">{s.title}</h1>
                  <p className={`mt-5 max-w-md text-base md:text-lg ${light ? "text-white/80" : "text-ink/70"}`}>{s.sub}</p>
                  <div className="mt-8 flex gap-3">
                    <Link href={s.href} tabIndex={active ? 0 : -1} className={`shine ${light ? "btn-gold" : "btn-primary"}`}>
                      {s.cta}
                    </Link>
                    <Link href="/collections/bestsellers" tabIndex={active ? 0 : -1} className={`hidden rounded-lg border px-6 py-3 font-semibold transition sm:inline-flex ${light ? "border-white/40 text-white hover:bg-white/10" : "border-ink/30 hover:bg-white/60"}`}>
                      Bestsellers
                    </Link>
                  </div>
                </div>
                <div className="relative hidden h-full md:block">
                  <div className="absolute right-[18%] top-1/2 h-[340px] w-[340px] -translate-y-1/2 animate-float-slow">
                    <div className="h-full w-full overflow-hidden rounded-full shadow-2xl ring-8 ring-white/25">
                      <div key={active ? `kb-${i}` : "kb"} className={`h-full w-full ${active ? "animate-kenburns" : ""}`}>
                        <ProductArt uid={`hero${idx}a`} {...s.art[0]} className="h-full w-full" />
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-12 right-0 h-[200px] w-[200px] animate-float" style={{ animationDelay: "1.2s" }}>
                    <div className="h-full w-full overflow-hidden rounded-full shadow-2xl ring-8 ring-white/25">
                      <ProductArt uid={`hero${idx}b`} {...s.art[1]} view={1} className="h-full w-full" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-20 right-4 h-36 w-36 animate-float overflow-hidden rounded-full shadow-xl ring-4 ring-white/30 md:hidden">
                  <ProductArt uid={`hero${idx}m`} {...s.art[0]} className="h-full w-full" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button onClick={() => setI((i - 1 + n) % n)} className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 shadow-lg backdrop-blur transition hover:scale-110 hover:bg-white md:flex" aria-label="Previous slide">
        <ChevronLeft size={20} />
      </button>
      <button onClick={() => setI((i + 1) % n)} className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 shadow-lg backdrop-blur transition hover:scale-110 hover:bg-white md:flex" aria-label="Next slide">
        <ChevronRight size={20} />
      </button>

      {/* Story-style progress bars */}
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2">
        {SLIDES.map((s, idx) => (
          <button key={s.title} onClick={() => setI(idx)} className="h-1.5 w-10 overflow-hidden rounded-full bg-white/35 backdrop-blur md:w-14" aria-label={`Go to slide ${idx + 1}: ${s.eyebrow}`}>
            <span
              key={idx === i ? `p-${i}-${stopped}` : "p"}
              className={`block h-full origin-left rounded-full bg-white ${idx < i ? "scale-x-100" : idx === i ? (stopped ? "scale-x-50" : "animate-progress") : "scale-x-0"}`}
              style={idx === i && !stopped ? { animationDuration: `${DURATION}ms` } : undefined}
            />
          </button>
        ))}
        <button onClick={() => setPaused(!paused)} className="ml-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/30 text-white backdrop-blur" aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
          {paused ? <Play size={11} /> : <Pause size={11} />}
        </button>
      </div>
    </section>
  );
}
