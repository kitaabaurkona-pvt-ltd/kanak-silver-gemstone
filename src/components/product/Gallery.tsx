"use client";

import { useRef, useState } from "react";
import type { Product } from "@/lib/types";
import ProductImage from "./ProductImage";

const VIEWS = [0, 1, 2, 3];
const LABELS = ["Front", "Close-up", "Studio", "Gift box"];

export default function Gallery({ p }: { p: Product }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const views = p.images.length > 1 ? p.images.map((_, i) => i) : VIEWS;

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
            <span key={v} className={`h-1.5 rounded-full transition-all ${i === active ? "w-6 bg-ink" : "w-1.5 bg-line"}`} />
          ))}
        </div>
      </div>

      {/* Desktop: thumbs + zoomable main */}
      <div className="hidden gap-4 md:grid md:grid-cols-[84px_1fr]">
        <div className="flex flex-col gap-3">
          {views.map((v, i) => (
            <button
              key={v}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`aspect-square overflow-hidden rounded-lg ring-offset-2 transition ${i === active ? "ring-2 ring-ink" : "ring-1 ring-line hover:ring-ink/40"}`}
              aria-label={`Show ${LABELS[i] ?? `image ${i + 1}`}`}
            >
              <ProductImage p={p} view={v} sizes="84px" />
            </button>
          ))}
        </div>
        <div
          className="relative aspect-square cursor-zoom-in overflow-hidden rounded-2xl"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
          }}
          onMouseLeave={() => setZoom(null)}
        >
          <div
            className="h-full w-full transition-transform duration-200"
            style={zoom ? { transform: "scale(1.9)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
          >
            <ProductImage p={p} view={views[active]} priority sizes="(max-width: 1024px) 60vw, 640px" />
          </div>
          {!zoom && <span className="absolute bottom-3 right-3 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium">Hover to zoom</span>}
        </div>
      </div>
    </div>
  );
}
