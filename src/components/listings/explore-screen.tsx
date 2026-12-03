"use client";

import { ListingPeek } from "@/components/map/listing-peek";
import { ListingFilters } from "@/components/listings/listing-filters";
import { ListingResults } from "@/components/listings/listing-results";
import { ErrorState } from "@/components/ui/empty-state";
import { cn } from "@/lib/cn";
import { errorMessage, getListings } from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";
import type { ListingCategory, ListingType } from "@/lib/types";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";

const ExploreMap = dynamic(() => import("@/components/map/explore-map"), {
  ssr: false,
  loading: () => (
    <div role="status" className="h-full w-full animate-pulse bg-line/80 motion-reduce:animate-none">
      <span className="sr-only">Cargando mapa</span>
    </div>
  ),
});

export function ExploreScreen() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [type, setType] = useState<ListingType | "todos">("todos");
  const [category, setCategory] = useState<ListingCategory | "todas">("todas");
  const [view, setView] = useState<"mapa" | "lista">("mapa");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query), 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  function changeQuery(value: string) {
    setQuery(value);
    setPage(1);
    setSelectedId(null);
  }

  function changeType(value: ListingType | "todos") {
    setType(value);
    setPage(1);
    setSelectedId(null);
  }

  function changeCategory(value: ListingCategory | "todas") {
    setCategory(value);
    setPage(1);
    setSelectedId(null);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedId(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const listings = useQuery({
    queryKey: queryKeys.listings({ query: debouncedQuery, type, category }),
    queryFn: () => getListings({ query: debouncedQuery, type, category }),
    placeholderData: keepPreviousData,
  });

  const selected = useMemo(
    () => listings.data?.find((listing) => listing.id === selectedId) ?? null,
    [listings.data, selectedId],
  );

  const filters = (idPrefix: string) => (
    <ListingFilters
      idPrefix={idPrefix}
      query={query}
      type={type}
      category={category}
      onQueryChange={changeQuery}
      onTypeChange={changeType}
      onCategoryChange={changeCategory}
    />
  );

  return (
    <div className="flex h-[calc(100dvh-4rem-env(safe-area-inset-bottom))] flex-col md:h-[calc(100dvh-4rem)]">
      <div className="hidden shrink-0 border-b border-line px-6 py-4 md:block">
        <h1 className="text-3xl font-extrabold tracking-tight">Quédate con esto</h1>
        <div className="mt-3">{filters("escritorio")}</div>
      </div>

      <div className="flex min-h-0 flex-1">
        <section
          aria-label="Publicaciones"
          className={cn(
            "min-h-0 flex-col overflow-y-auto px-4 py-4 md:flex md:w-[26rem] md:shrink-0 md:border-r md:border-line md:px-5",
            view === "lista" ? "flex" : "hidden",
          )}
        >
          <div className="mb-4 md:hidden">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h1 className="text-2xl font-extrabold tracking-tight">Quédate con esto</h1>
              <ViewToggle view={view} onChange={setView} />
            </div>
            {filters("lista")}
          </div>
          {listings.isPending ? <ListSkeleton /> : null}
          {listings.isError ? (
            <ErrorState
              description={errorMessage(listings.error)}
              onRetry={() => {
                void listings.refetch();
              }}
            />
          ) : null}
          {listings.data ? (
            <ListingResults listings={listings.data} page={page} onPageChange={setPage} />
          ) : null}
        </section>

        <section
          aria-label="Mapa"
          className={cn("relative min-h-0 flex-1", view === "mapa" ? "block" : "hidden md:block")}
        >
          <ExploreMap
            listings={listings.data ?? []}
            selectedId={selected?.id ?? null}
            onSelect={setSelectedId}
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[500] p-3 md:hidden">
            <div className="pointer-events-auto rounded-2xl bg-paper/95 p-3 shadow-sm ring-1 ring-line backdrop-blur">
              <div className="mb-2 flex items-center justify-between gap-3">
                <h1 className="text-xl font-extrabold tracking-tight">Quédate con esto</h1>
                <ViewToggle view={view} onChange={setView} />
              </div>
              {filters("mapa")}
            </div>
          </div>
          {listings.data && listings.data.length === 0 ? (
            <p className="pointer-events-none absolute inset-x-4 bottom-4 z-[500] rounded-2xl bg-surface/95 px-4 py-3 text-center text-sm font-semibold text-ink ring-1 ring-line md:bottom-6">
              Todavía no hay publicaciones en esta zona
            </p>
          ) : null}
          {selected ? (
            <ListingPeek
              listing={selected}
              onClose={() => setSelectedId(null)}
              className="fixed inset-x-3 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-40 md:absolute md:inset-x-auto md:bottom-4 md:left-4 md:w-96"
            />
          ) : null}
        </section>
      </div>
    </div>
  );
}

function ViewToggle({
  view,
  onChange,
}: {
  view: "mapa" | "lista";
  onChange: (view: "mapa" | "lista") => void;
}) {
  const next = view === "mapa" ? "lista" : "mapa";
  return (
    <button
      type="button"
      onClick={() => onChange(next)}
      className="inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-full bg-primary px-4 text-sm font-bold text-white"
    >
      {view === "mapa" ? "Ver lista" : "Ver mapa"}
    </button>
  );
}

function ListSkeleton() {
  return (
    <div role="status" aria-live="polite" className="space-y-3">
      <span className="sr-only">Cargando publicaciones</span>
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="h-32 animate-pulse rounded-2xl bg-line/80 motion-reduce:animate-none" />
      ))}
    </div>
  );
}
