import Link from "next/link";
import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";
import Slider from "@/components/ui/Slider";
import Reveal from "@/components/ui/Reveal";

const TONES = {
  plain: "",
  blush: "bg-gradient-to-b from-blush/70 to-white",
  lilac: "bg-gradient-to-b from-lilac to-white",
  mint: "bg-gradient-to-b from-mint to-white",
  sky: "bg-gradient-to-b from-sky to-white",
  butter: "bg-gradient-to-b from-butter to-white",
};

export default function ProductRail({
  title,
  subtitle,
  eyebrow,
  products,
  href,
  tone = "plain",
  autoplay = 0,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  products: Product[];
  href?: string;
  tone?: keyof typeof TONES;
  autoplay?: number;
}) {
  if (!products.length) return null;
  return (
    <section className={`py-10 md:py-14 ${TONES[tone]}`}>
      <div className="container-k">
        <Reveal className="mb-7 flex items-end justify-between gap-4">
          <div>
            {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-kanak-dark">✦ {eyebrow}</p>}
            <h2 className="section-title">{title}</h2>
            {subtitle && <p className="mt-1.5 text-sm text-muted">{subtitle}</p>}
          </div>
          {href && (
            <Link href={href} className="group flex shrink-0 items-center gap-1 text-sm font-semibold">
              <span className="underline decoration-kanak decoration-2 underline-offset-4 transition group-hover:text-kanak-dark">View all</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          )}
        </Reveal>
        <Reveal delay={120}>
          <Slider itemClass="w-[46%] sm:w-[31%] lg:w-[23%] xl:w-[19%]" autoplay={autoplay} label={title}>
            {products.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </Slider>
        </Reveal>
      </div>
    </section>
  );
}
