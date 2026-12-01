"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  children: React.ReactNode;
  /** Tailwind width classes for each slide, e.g. "w-[46%] md:w-[23%]" */
  itemClass?: string;
  gapClass?: string;
  autoplay?: number; // ms, 0 = off
  arrows?: "side" | "none";
  indicator?: "dots" | "bar" | "none";
  dark?: boolean;
  className?: string;
  label?: string;
};

/**
 * Lightweight carousel: native scroll-snap (smooth on touch), arrow buttons, mouse drag,
 * dots or progress bar, and optional autoplay that pauses on hover, touch and when off-screen.
 */
export default function Slider({ children, itemClass = "w-[80%] md:w-[31%]", gapClass = "gap-4 md:gap-5", autoplay = 0, arrows = "side", indicator = "bar", dark = false, className = "", label = "carousel" }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const paused = useRef(false);
  const visible = useRef(true);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const items = Children.toArray(children);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    setPages(Math.max(1, Math.round(el.scrollWidth / el.clientWidth)));
    setPage(Math.round(el.scrollLeft / el.clientWidth));
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const raf = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [measure]);

  const go = useCallback((dir: number) => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (dir > 0 && el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
    else el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(() => {
      if (!paused.current && visible.current && !document.hidden) go(1);
    }, autoplay);
    return () => clearInterval(t);
  }, [autoplay, go]);

  const btn = `absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition hover:scale-110 disabled:pointer-events-none disabled:opacity-0 md:flex ${dark ? "bg-white/15 text-white backdrop-blur hover:bg-white/25" : "bg-white text-ink hover:bg-ink hover:text-white"}`;

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => {
        paused.current = false;
        drag.current = null;
      }}
      onTouchStart={() => (paused.current = true)}
      onTouchEnd={() => setTimeout(() => (paused.current = false), 4000)}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div
        ref={track}
        onScroll={measure}
        onMouseDown={(e) => {
          const el = track.current!;
          drag.current = { x: e.clientX, left: el.scrollLeft, moved: false };
        }}
        onMouseMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 5) {
            d.moved = true;
            track.current!.style.scrollSnapType = "none";
            track.current!.scrollLeft = d.left - dx;
          }
        }}
        onMouseUp={() => {
          if (track.current) track.current.style.scrollSnapType = "";
          setTimeout(() => (drag.current = null), 0);
        }}
        onClickCapture={(e) => {
          if (drag.current?.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className={`no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto scroll-smooth px-4 md:mx-0 md:px-0 ${gapClass}`}
      >
        {items.map((child, i) => (
          <div key={i} className={`shrink-0 snap-start ${itemClass}`}>
            {child}
          </div>
        ))}
      </div>

      {arrows === "side" && (
        <>
          <button onClick={() => go(-1)} disabled={!canPrev} className={`${btn} -left-5`} aria-label="Previous">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => go(1)} disabled={!canNext && !autoplay} className={`${btn} -right-5`} aria-label="Next">
            <ChevronRight size={20} />
          </button>
        </>
      )}

      {indicator === "bar" && pages > 1 && (
        <div className={`mx-auto mt-6 h-1 w-40 overflow-hidden rounded-full ${dark ? "bg-white/20" : "bg-line"}`}>
          <div className={`h-full rounded-full transition-[width] duration-300 ${dark ? "bg-kanak-light" : "bg-gradient-to-r from-kanak to-ruby"}`} style={{ width: `${Math.max(12, progress * 100)}%` }} />
        </div>
      )}
      {indicator === "dots" && pages > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              onClick={() => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" })}
              className={`h-2 rounded-full transition-all duration-300 ${i === page ? `w-7 ${dark ? "bg-kanak-light" : "bg-kanak"}` : `w-2 ${dark ? "bg-white/40" : "bg-line"}`}`}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
