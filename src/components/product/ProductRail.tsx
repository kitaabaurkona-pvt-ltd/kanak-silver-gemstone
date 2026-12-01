"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";

export default function ProductRail({ title, subtitle, products, href }: { title: string; subtitle?: string; products: Product[]; href?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: "smooth" });
  if (!products.length) return null;
  return (
    <section className="container-k py-10 md:py-14">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="mt-1.5 text-sm text-muted">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          {href && (
            <Link href={href} className="mr-2 text-sm font-semibold underline underline-offset-4 hover:text-kanak-dark">
              View all
            </Link>
          )}
          <button onClick={() => scroll(-1)} className="hidden h-9 w-9 items-center justify-center rounded-full border border-line hover:border-ink md:flex" aria-label="Scroll left">
            <ChevronLeft size={18} />
          </button>
          <button onClick={() => scroll(1)} className="hidden h-9 w-9 items-center justify-center rounded-full border border-line hover:border-ink md:flex" aria-label="Scroll right">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div ref={ref} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 md:mx-0 md:gap-5 md:px-0">
        {products.map((p) => (
          <div key={p.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[23%] xl:w-[19%]">
            <ProductCard p={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
