"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import CollectionView from "@/components/collection/CollectionView";
import { GridSkeleton } from "@/components/collection/GridSkeleton";
import { loadSearchResults } from "@/lib/preview";
import { SEARCH_CHIPS } from "@/lib/site";
import type { Product } from "@/lib/types";

function Results() {
  const q = (useSearchParams().get("q") ?? "").trim();
  const [state, setState] = useState<{ q: string; results: Product[] } | null>(null);

  useEffect(() => {
    let cancelled = false;
    (q ? loadSearchResults(q) : Promise.resolve([])).then((results: Product[]) => {
      if (!cancelled) setState({ q, results });
    });
    return () => {
      cancelled = true;
    };
  }, [q]);

  const loading = !state || state.q !== q;
  const results = loading ? [] : state.results;

  return (
    <>
      <div className="container-k py-8">
        <h1 className="font-display text-3xl font-semibold md:text-4xl">{q ? <>Results for “{q}”</> : "Search our jewellery"}</h1>
        <p className="mt-1 text-sm text-muted">{!q ? "Try one of these popular searches" : loading ? "Searching…" : `${results.length} designs found`}</p>
        {(!q || (!loading && results.length === 0)) && (
          <div className="mt-6 flex flex-wrap gap-2">
            {SEARCH_CHIPS.map((c) => (
              <Link key={c} href={`/search?q=${encodeURIComponent(c)}`} className="rounded-full border border-line px-4 py-2 text-sm hover:border-ink">
                {c}
              </Link>
            ))}
          </div>
        )}
      </div>
      {q && loading && <GridSkeleton />}
      {results.length > 0 && <CollectionView products={results} />}
    </>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<GridSkeleton />}>
      <Results />
    </Suspense>
  );
}
