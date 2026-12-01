import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import CollectionView from "@/components/collection/CollectionView";
import { GridSkeleton } from "@/components/collection/GridSkeleton";
import { searchProducts } from "@/lib/catalog";
import { SEARCH_CHIPS } from "@/lib/site";

export const metadata: Metadata = { title: "Search" };

async function Results({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const q = String((await searchParams).q ?? "").trim();
  const results = q ? await searchProducts(q) : [];
  return (
    <>
      <div className="container-k py-8">
        <h1 className="font-display text-3xl font-semibold md:text-4xl">{q ? <>Results for “{q}”</> : "Search our jewellery"}</h1>
        <p className="mt-1 text-sm text-muted">{q ? `${results.length} designs found` : "Try one of these popular searches"}</p>
        {(!q || results.length === 0) && (
          <div className="mt-6 flex flex-wrap gap-2">
            {SEARCH_CHIPS.map((c) => (
              <Link key={c} href={`/search?q=${encodeURIComponent(c)}`} className="rounded-full border border-line px-4 py-2 text-sm hover:border-ink">
                {c}
              </Link>
            ))}
          </div>
        )}
      </div>
      {results.length > 0 && <CollectionView products={results} />}
    </>
  );
}

export default function SearchPage(props: PageProps<"/search">) {
  return (
    <Suspense fallback={<GridSkeleton />}>
      <Results searchParams={props.searchParams} />
    </Suspense>
  );
}
