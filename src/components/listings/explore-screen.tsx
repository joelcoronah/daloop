"use client";

import { ListingFilters } from "@/components/listings/listing-filters";
import { ListingResults } from "@/components/listings/listing-results";
import { ListingSheet } from "@/components/listings/listing-sheet";
import { ListingPeek } from "@/components/map/listing-peek";
import type { ExploreMapHandle, MapBounds } from "@/components/map/explore-map";
import { ErrorState } from "@/components/ui/empty-state";
import { errorMessage, getListings } from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";
import type { Listing, ListingCategory, ListingType } from "@/lib/types";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";

const ExploreMap = dynamic(() => import("@/components/map/explore-map"), {
  ssr: false,
  loading: () => (
    <div role="status" className="h-full w-full animate-pulse bg-line/80 motion-reduce:animate-none">
      <span className="sr-only">Cargando mapa</span>
    </div>
  ),
});

function insideBounds(listing: Listing, bounds: MapBounds) {
  return (
    listing.latitude <= bounds.north &&
    listing.latitude >= bounds.south &&
    listing.longitude <= bounds.east &&
    listing.longitude >= bounds.west
  );
}

export function ExploreScreen() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [type, setType] = useState<ListingType | "todos">("todos");
  const [category, setCategory] = useState<ListingCategory | "todas">("todas");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [area, setArea] = useState<MapBounds | null>(null);
  const [mapMoved, setMapMoved] = useState(false);
  const [locateMessage, setLocateMessage] = useState("");
  const mapHandle = useRef<ExploreMapHandle | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query), 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  function changeQuery(value: string) {
    setQuery(value);
    setSelectedId(null);
    setArea(null);
    setMapMoved(false);
  }

  function changeType(value: ListingType | "todos") {
    setType(value);
    setSelectedId(null);
    setArea(null);
    setMapMoved(false);
  }

  function changeCategory(value: ListingCategory | "todas") {
    setCategory(value);
    setSelectedId(null);
    setArea(null);
    setMapMoved(false);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedId(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!locateMessage) return;
    const timer = window.setTimeout(() => setLocateMessage(""), 3200);
    return () => window.clearTimeout(timer);
  }, [locateMessage]);

  const listings = useQuery({
    queryKey: queryKeys.listings({ query: debouncedQuery, type, category }),
    queryFn: () => getListings({ query: debouncedQuery, type, category }),
    placeholderData: keepPreviousData,
  });

  const shown = useMemo(
    () => (listings.data ?? []).filter((listing) => (area ? insideBounds(listing, area) : true)),
    [listings.data, area],
  );

  const selected = useMemo(
    () => shown.find((listing) => listing.id === selectedId) ?? null,
    [shown, selectedId],
  );

  const fitKey = `${debouncedQuery}|${type}|${category}|${listings.data?.length ?? 0}`;
  const resultsKey = `${fitKey}|${area ? `${area.north.toFixed(3)}:${area.south.toFixed(3)}:${area.east.toFixed(3)}:${area.west.toFixed(3)}` : "todo"}`;

  function searchThisArea() {
    const bounds = mapHandle.current?.getBounds();
    if (!bounds) return;
    setArea(bounds);
    setMapMoved(false);
    setSelectedId(null);
  }

  return (
    <div className="flex h-[calc(100dvh-4rem-env(safe-area-inset-bottom))] flex-col md:h-[calc(100dvh-4rem)]">
      <div className="hidden shrink-0 border-b border-line px-4 py-2 md:block">
        <div className="flex items-center gap-3">
          <h1 className="shrink-0 text-xl font-extrabold tracking-tight">Quédate con esto</h1>
          <ListingFilters
            idPrefix="escritorio"
            variant="inline"
            query={query}
            type={type}
            category={category}
            onQueryChange={changeQuery}
            onTypeChange={changeType}
            onCategoryChange={changeCategory}
          />
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        <section
          aria-label="Publicaciones"
          className="hidden min-h-0 w-[36rem] shrink-0 flex-col overflow-y-auto border-r border-line px-4 py-4 md:flex"
        >
          {listings.isPending ? <ListSkeleton /> : null}
          {listings.isError ? (
            <ErrorState
              description={errorMessage(listings.error)}
              onRetry={() => {
                void listings.refetch();
              }}
            />
          ) : null}
          {listings.data ? <ListingResults key={resultsKey} listings={shown} /> : null}
        </section>

        <section aria-label="Mapa" className="relative min-h-0 min-w-0 flex-1">
          <ExploreMap
            listings={shown}
            selectedId={selected?.id ?? null}
            onSelect={setSelectedId}
            fitKey={fitKey}
            mapHandle={mapHandle}
            onUserMove={() => setMapMoved(true)}
            onLocateDenied={() => setLocateMessage("No pudimos usar tu ubicación. El mapa sigue en Valencia.")}
          />

          <div className="absolute inset-x-0 top-0 z-[500] border-b border-line/80 bg-paper/95 px-3 py-2 backdrop-blur md:hidden">
            <h1 className="sr-only">Quédate con esto</h1>
            <ListingFilters
              idPrefix="mapa"
              variant="strip"
              query={query}
              type={type}
              category={category}
              onQueryChange={changeQuery}
              onTypeChange={changeType}
              onCategoryChange={changeCategory}
            />
          </div>

          {mapMoved ? (
            <button
              type="button"
              onClick={searchThisArea}
              className="absolute left-1/2 top-28 z-[500] inline-flex h-10 -translate-x-1/2 cursor-pointer items-center rounded-full bg-ink px-4 text-sm font-bold text-white shadow-md md:top-3"
            >
              Buscar en esta zona
            </button>
          ) : null}

          <button
            type="button"
            aria-label="Centrar en mi ubicación"
            onClick={() => mapHandle.current?.locate()}
            className="absolute right-3 bottom-44 z-[400] grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-surface text-primary shadow-md ring-1 ring-line md:bottom-4"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21" />
            </svg>
          </button>

          {locateMessage ? (
            <p className="absolute inset-x-4 bottom-44 z-[500] rounded-2xl bg-surface/95 px-4 py-3 text-center text-sm font-semibold text-ink ring-1 ring-line md:bottom-20 md:left-auto md:right-16 md:w-72">
              {locateMessage}
            </p>
          ) : null}

          {listings.isSuccess && shown.length === 0 ? (
            <p className="pointer-events-none absolute inset-x-4 bottom-44 z-[500] rounded-2xl bg-surface/95 px-4 py-3 text-center text-sm font-semibold text-ink ring-1 ring-line md:bottom-6">
              Todavía no hay publicaciones en esta zona
            </p>
          ) : null}

          {selected ? (
            <ListingPeek
              listing={selected}
              onClose={() => setSelectedId(null)}
              className="absolute bottom-4 left-4 z-[500] hidden w-96 md:flex"
            />
          ) : null}

          {listings.isSuccess ? (
            <ListingSheet
              listings={shown}
              selected={selected}
              onClearSelection={() => setSelectedId(null)}
            />
          ) : null}
        </section>
      </div>
    </div>
  );
}

function ListSkeleton() {
  return (
    <div role="status" aria-live="polite" className="space-y-3">
      <span className="sr-only">Cargando publicaciones</span>
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="h-44 animate-pulse rounded-2xl bg-line/80 motion-reduce:animate-none" />
      ))}
    </div>
  );
}
