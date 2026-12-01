import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <defs>
        <linearGradient id="kgold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9CD8B" />
          <stop offset="0.5" stopColor="#B8893B" />
          <stop offset="1" stopColor="#8A6224" />
        </linearGradient>
      </defs>
      <path d="M24 3 L42 17 L24 45 L6 17 Z" fill="none" stroke="url(#kgold)" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M6 17 H42 M16 17 L24 45 L32 17 M16 17 L24 3 L32 17" fill="none" stroke="url(#kgold)" strokeWidth="1.2" strokeLinejoin="round" opacity="0.8" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Kanak Silver & Gemstone home">
      <LogoMark />
      <span className="leading-none">
        <span className={`block font-display text-[1.7rem] font-semibold tracking-[0.18em] ${light ? "text-white" : "text-ink"}`}>KANAK</span>
        <span className={`block text-[0.58rem] font-semibold tracking-[0.32em] ${light ? "text-kanak-light" : "text-kanak-dark"}`}>SILVER &amp; GEMSTONE</span>
      </span>
    </Link>
  );
}
