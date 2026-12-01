import type { Metadata } from "next";
import Link from "next/link";
import { CollectionsGrid } from "@/components/home/Sections";
import ContentShell from "@/components/layout/ContentShell";
import { COLLECTIONS } from "@/lib/data/collections";

export const metadata: Metadata = { title: "All Collections" };

const GROUPS: [string, string[]][] = [
  ["Jewellery type", ["rings", "earrings", "pendants", "bracelets", "bangles", "anklets", "chains", "sets", "mangalsutras", "nose-pins", "toe-rings"]],
  ["Shop for", ["women", "men", "kids", "couple-rings"]],
  ["Themes", ["gemstone", "evil-eye", "personalised", "bestsellers", "new-arrivals"]],
  ["Occasions", ["wedding", "anniversary", "birthday", "festive", "office"]],
];

export default function AllCollections() {
  return (
    <>
      <ContentShell title="All Collections" eyebrow="Browse" intro="Every story we tell in silver and stone.">
        <div className="not-prose grid gap-8 sm:grid-cols-2">
          {GROUPS.map(([title, slugs]) => (
            <div key={title}>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-kanak-dark">{title}</p>
              <ul className="space-y-2">
                {slugs.map((s) => (
                  <li key={s}>
                    <Link href={`/collections/${s}`} className="text-sm hover:underline">
                      {COLLECTIONS.find((c) => c.slug === s)?.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ContentShell>
      <CollectionsGrid />
    </>
  );
}
