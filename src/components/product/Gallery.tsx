"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import type { Product } from "@/lib/types";
import ProductImage from "./ProductImage";

const VIEWS = [0, 1, 2, 3];
const LABELS = ["Front", "Close-up", "Studio", "Gift box"];

export default function Gallery({ p }: { p: Product }) {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const views = p.images.length > 1 ? p.images.map((_, i) => i) : VIEWS;
  const n = views.length;

  const show = (i: number) => {
    const next = (i + n) % n;
    setDir(next > active || (active === n - 1 && next === 0) ? 1 : -1);
    setActive(next);
  };

  return (
    <div className="lg:sticky lg:top-[130px]">
      {/* Mobile: swipeable */}
      <div className="md:hidden">
        <div
          ref={strip}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto"
          onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        >
          {views.map((v) => (
            <div key={v} className="aspect-square w-full shrink-0 snap-center">
              <ProductImage p={p} view={v} priority={v === 0} sizes="100vw" />
            </div>
          ))}
        </div>
        <div className="mt-3 flex justify-center gap-1.5">
          {views.map((v, i) => (
            <span key={v} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-7 bg-gradient-to-r from-kanak to-ruby" : "w-1.5 bg-line"}`} />
          ))}
        </div>
      </div>

      {/* Desktop: thumbs + zoomable main */}
      <div className="hidden gap-4 md:grid md:grid-cols-[84px_1fr]">
        <div className="flex flex-col gap-3">
          {views.map((v, i) => (
            <button
              key={v}
              onMouseEnter={() => show(i)}
              onClick={() => show(i)}
              className={`group rounded-xl p-[2px] transition duration-300 ${i === active ? "bg-gradient-to-br from-kanak via-ruby to-amethyst shadow-md" : "bg-line hover:bg-kanak-light"}`}
              aria-label={`Show ${LABELS[i] ?? `image ${i + 1}`}`}
            >
              <div className="aspect-square overflow-hidden rounded-[10px] bg-white">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-110">
                  <ProductImage p={p} view={v} sizes="84px" />
                </div>
              </div>
            </button>
          ))}
        </div>
        <div className="relative">
          <div className="pointer-events-none absolute -inset-4 rounded-[2rem] opacity-40 blur-2xl" style={{ background: `radial-gradient(circle at 30% 30%, ${p.gemColor}, transparent 60%), radial-gradient(circle at 80% 80%, #B8893B66, transparent 55%)` }} />
          <div
            className="group relative aspect-square cursor-zoom-in overflow-hidden rounded-2xl shadow-[0_20px_60px_-25px_rgba(27,31,59,0.45)]"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
            }}
            onMouseLeave={() => setZoom(null)}
          >
            <div key={active} className="h-full w-full" style={{ animation: `${dir > 0 ? "gallery-in-right" : "gallery-in-left"} 0.5s cubic-bezier(0.2,0.7,0.2,1) both` }}>
              <div className="h-full w-full transition-transform duration-200" style={zoom ? { transform: "scale(1.9)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}>
                <ProductImage p={p} view={views[active]} priority sizes="(max-width: 1024px) 60vw, 640px" />
              </div>
            </div>
            <button onClick={() => show(active - 1)} className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 opacity-0 shadow-md backdrop-blur transition group-hover:opacity-100 hover:scale-110" aria-label="Previous image">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => show(active + 1)} className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 opacity-0 shadow-md backdrop-blur transition group-hover:opacity-100 hover:scale-110" aria-label="Next image">
              <ChevronRight size={18} />
            </button>
            {!zoom && (
              <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium backdrop-blur">
                <ZoomIn size={12} /> Hover to zoom
              </span>
            )}
            <span className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
              {active + 1} / {n}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
