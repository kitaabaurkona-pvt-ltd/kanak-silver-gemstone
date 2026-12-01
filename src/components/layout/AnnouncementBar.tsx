"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ANNOUNCEMENTS } from "@/lib/site";

export default function AnnouncementBar() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % ANNOUNCEMENTS.length), 4500);
    return () => clearInterval(t);
  }, []);
  const a = ANNOUNCEMENTS[i];
  return (
    <div className="animate-gradient bg-gradient-to-r from-ink via-amethyst to-ink bg-[length:200%_auto] text-white">
      <div className="container-k flex h-9 items-center justify-between text-xs sm:text-[13px]">
        <button aria-label="Previous announcement" onClick={() => setI((i - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)} className="p-1 opacity-70 hover:opacity-100">
          <ChevronLeft size={14} />
        </button>
        <Link key={i} href={a.href} className="animate-fade-up truncate px-2 text-center tracking-wide">
          {a.text}
        </Link>
        <button aria-label="Next announcement" onClick={() => setI((i + 1) % ANNOUNCEMENTS.length)} className="p-1 opacity-70 hover:opacity-100">
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
