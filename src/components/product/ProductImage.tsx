import Image from "next/image";
import ProductArt from "./ProductArt";
import type { Category, Metal, Motif } from "@/lib/types";

type P = {
  id: string;
  name: string;
  category: Category;
  motif: Motif;
  metal: Metal;
  gemColor: string;
  gemstone: string;
  images: string[];
};

/** Shows the real product photo if one exists, otherwise the illustrated render. */
export default function ProductImage({ p, view = 0, className = "", sizes = "(max-width: 768px) 50vw, 25vw", priority = false }: { p: P; view?: number; className?: string; sizes?: string; priority?: boolean }) {
  const src = p.images[view] ?? (view === 0 ? p.images[0] : undefined);
  if (src) {
    return (
      <div className={`relative ${className}`}>
        <Image src={src} alt={p.name} fill sizes={sizes} className="object-cover" priority={priority} />
      </div>
    );
  }
  return (
    <ProductArt
      uid={`${p.id}-${view}`}
      category={p.category}
      motif={p.motif}
      metal={p.metal}
      gemColor={p.gemColor}
      gemstone={p.gemstone}
      view={view}
      className={`h-full w-full ${className}`}
    />
  );
}
