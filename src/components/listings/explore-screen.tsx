"use client";

import { ListingFilters } from "@/components/listings/listing-filters";
import { RegionPicker } from "@/components/listings/region-picker";
import { ListingResults } from "@/components/listings/listing-results";
import { ListingSheet } from "@/components/listings/listing-sheet";
import { ListingPeek } from "@/components/map/listing-peek";
import type { ExploreMapHandle, MapBounds } from "@/components/map/explore-map";
import { Button, ButtonLink } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/empty-state";
import { Spinner } from "@/components/ui/spinner";
import { errorMessage, getListings } from "@/lib/api";
import { CATEGORY_LABEL } from "@/lib/constants";
import { queryKeys } from "@/lib/query-keys";
import {
  REGION_PARAM,
  findVenezuelaState,
  readStoredRegion,
  storeRegion,
  type VenezuelaState,
} from "@/lib/venezuela-states";
import type { ListingCategory, ListingType } from "@/lib/types";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

const ExploreMap = dynamic(() => import("@/components/map/explore-map"), {
  ssr: false,
  loading: () => (
    <div role="status" className="skeleton h-full w-full">
      <span className="sr-only">Cargando mapa</span>
    </div>
  ),
});

/** Redondea a 3 decimales (~100 m) para que pequeños movimientos no cambien la clave de la consulta. */
const BOUNDS_DECIMALS = 3;

function roundBounds(bounds: MapBounds): MapBounds {
  const factor = 10 ** BOUNDS_DECIMALS;
  const round = (value: number) => Math.round(value * factor) / factor;
  return {
    north: round(bounds.north),
    south: round(bounds.south),
    east: round(bounds.east),
    west: round(bounds.west),
  };
}

function sameBounds(a: MapBounds, b: MapBounds): boolean {
  return a.north === b.north && a.south === b.south && a.east === b.east && a.west === b.west;
}

let savedRegionCache: VenezuelaState | null | undefined;

function subscribeToSavedRegion() {
  return () => {};
}

/** La región guardada se lee una sola vez: ?estado= manda y, si falta, se usa localStorage. */
function getSavedRegion(): VenezuelaState | null {
  if (savedRegionCache === undefined) {
    const fromUrl = findVenezuelaState(new URLSearchParams(window.location.search).get(REGION_PARAM));
    savedRegionCache = fromUrl ?? readStoredRegion();
    if (savedRegionCache && !fromUrl) syncRegionUrl(savedRegionCache.slug);
  }
  return savedRegionCache;
}

function getServerRegion(): undefined {
  return undefined;
}

function syncRegionUrl(slug: string) {
  const url = new URL(window.location.href);
  url.searchParams.set(REGION_PARAM, slug);
  window.history.replaceState(window.history.state, "", url);
}

export function ExploreScreen() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [type, setType] = useState<ListingType | "todos">("todos");
  const [category, setCategory] = useState<ListingCategory | "todas">("todas");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [area, setArea] = useState<MapBounds | null>(null);
  const [locateMessage, setLocateMessage] = useState("");
  const mapHandle = useRef<ExploreMapHandle | null>(null);
  // undefined = todavía no se leyó (servidor y primera pintura); null = sin región elegida.
  const savedRegion = useSyncExternalStore(subscribeToSavedRegion, getSavedRegion, getServerRegion);
  const [chosenRegion, setChosenRegion] = useState<VenezuelaState | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const region = chosenRegion ?? savedRegion ?? null;
  const needsRegion = savedRegion !== undefined && region === null;

  function chooseRegion(state: VenezuelaState) {
    setChosenRegion(state);
    setPickerOpen(false);
    setSelectedId(null);
    storeRegion(state.slug);
    syncRegionUrl(state.slug);
  }

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query), 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  function changeQuery(value: string) {
    setQuery(value);
    setSelectedId(null);
  }

  function changeType(value: ListingType | "todos") {
    setType(value);
    setSelectedId(null);
  }

  function changeCategory(value: ListingCategory | "todas") {
    setCategory(value);
    setSelectedId(null);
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

  const filters = {
    query: debouncedQuery,
    type,
    category,
    ...(area ? { bounds: area } : {}),
  };
  const listings = useQuery({
    queryKey: queryKeys.listings(filters),
    queryFn: () => getListings(filters),
    placeholderData: keepPreviousData,
  });

  const results = listings.data;
  const shown = useMemo(() => results ?? [], [results]);

  const selected = useMemo(
    () => shown?.find((listing) => listing.id === selectedId) ?? null,
    [shown, selectedId],
  );

  // Sin la zona visible: al mover el mapa no hay que reencuadrarlo.
  const fitKey = `${debouncedQuery}|${type}|${category}`;
  const resultsKey = `${fitKey}|${area ? `${area.north.toFixed(3)}:${area.south.toFixed(3)}:${area.east.toFixed(3)}:${area.west.toFixed(3)}` : "todo"}`;

  const handleViewportSettled = useCallback((bounds: MapBounds) => {
    setArea((current) => {
      const next = roundBounds(bounds);
      return current && sameBounds(current, next) ? current : next;
    });
  }, []);

  function clearFilters() {
    setQuery("");
    setDebouncedQuery("");
    setType("todos");
    setCategory("todas");
    setSelectedId(null);
  }

  return (
    <div className="flex h-[calc(100dvh-4rem-env(safe-area-inset-bottom))] flex-col md:h-[calc(100dvh-4rem)]">
      <div className="flex min-h-0 flex-1">
        {/* En escritorio los filtros encabezan la columna de resultados: filtran la lista, y el mapa llega hasta arriba. */}
        <section
          aria-label="Publicaciones"
          className="hidden min-h-0 w-[min(36rem,55%)] shrink-0 flex-col border-r border-line md:flex"
        >
          <div className="shrink-0 space-y-3 border-b border-line bg-paper px-4 pt-4 pb-3">
            <h1 className="font-display text-xl font-semibold tracking-tight">Lo que hay en esta zona</h1>
            <ListingFilters
              idPrefix="escritorio"
              variant="panel"
              query={query}
              type={type}
              category={category}
              onQueryChange={changeQuery}
              onTypeChange={changeType}
              onCategoryChange={changeCategory}
              regionName={region?.name ?? null}
              onRegionClick={() => setPickerOpen(true)}
            />
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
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
          </div>
        </section>

        <section aria-label="Mapa" className="relative min-h-0 min-w-0 flex-1">
          <div className="absolute inset-x-0 top-0 z-[500] border-b border-line bg-paper p-3 md:hidden">
            <h1 className="sr-only">Lo que hay en esta zona</h1>
            <ListingFilters
              idPrefix="mapa"
              variant="compact"
              query={query}
              type={type}
              category={category}
              onQueryChange={changeQuery}
              onTypeChange={changeType}
              onCategoryChange={changeCategory}
            regionName={region?.name ?? null}
            onRegionClick={() => setPickerOpen(true)}
            />
          </div>

          <ExploreMap
            listings={shown}
            selectedId={selected?.id ?? null}
            onSelect={setSelectedId}
            fitKey={fitKey}
            mapHandle={mapHandle}
            regionView={region}
            onViewportSettled={handleViewportSettled}
            onLocateDenied={() => setLocateMessage("No pudimos usar tu ubicación. El mapa sigue en Valencia.")}
          />

          <button
            type="button"
            aria-label="Centrar en mi ubicación"
            onClick={() => mapHandle.current?.locate()}
            className="absolute right-3 bottom-48 z-[400] grid h-11 w-11 cursor-pointer place-items-center rounded-control bg-surface text-primary ring-1 ring-line md:bottom-4"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21" />
            </svg>
          </button>

          {listings.isFetching && !listings.isError ? (
            <p
              role="status"
              className="frame-pop absolute left-1/2 top-32 z-[500] inline-flex -translate-x-1/2 items-center gap-2 px-3 py-1.5 text-xs font-semibold text-ink md:top-3"
            >
              <Spinner className="text-primary" />
              Buscando en esta zona…
            </p>
          ) : null}

          {listings.isError ? (
            <div className="absolute inset-x-4 top-32 z-[500] md:hidden">
              <ErrorState
                description={errorMessage(listings.error)}
                onRetry={() => {
                  void listings.refetch();
                }}
              />
            </div>
          ) : null}

          {locateMessage ? (
            <p
              role="status"
              className="frame-pop absolute inset-x-4 bottom-48 z-[500] px-4 py-3 text-center text-sm font-semibold text-ink md:bottom-20 md:left-auto md:right-16 md:w-72"
            >
              {locateMessage}
            </p>
          ) : null}

          {listings.isSuccess && shown.length === 0 ? (
            <MapEmptyNotice
              hasFilters={debouncedQuery.trim() !== "" || type !== "todos" || category !== "todas"}
              onClear={clearFilters}
            />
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
              title={category === "todas" ? "En esta zona" : CATEGORY_LABEL[category]}
              filterKey={fitKey}
              listings={shown}
              selected={selected}
              onClearSelection={() => setSelectedId(null)}
            />
          ) : null}
        </section>
      </div>
      <RegionPicker
        open={needsRegion || pickerOpen}
        required={needsRegion}
        selectedSlug={region?.slug ?? null}
        onSelect={chooseRegion}
        onClose={() => setPickerOpen(false)}
      />
    </div>
  );
}

function ListSkeleton() {
  return (
    <div role="status" aria-live="polite" className="space-y-3">
      <span className="sr-only">Cargando publicaciones</span>
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="frame flex gap-3 p-2.5">
          <div className="skeleton size-28 shrink-0 rounded-[0.9rem]" />
          <div className="flex-1 space-y-2 py-1">
            <div className="skeleton h-4 w-4/5 rounded-control" />
            <div className="skeleton h-6 w-24 rounded-control" />
            <div className="skeleton h-3 w-3/5 rounded-control" />
          </div>
        </div>
      ))}
    </div>
  );
}

const MAP_SEARCH_IDS = ["mapa-buscar", "escritorio-buscar"];

/** Devuelve el foco al buscador visible cuando el aviso que tenía el foco desaparece. */
function focusSearchInput() {
  const input = MAP_SEARCH_IDS.map((id) => document.getElementById(id)).find(
    (node) => node instanceof HTMLInputElement && node.offsetParent !== null,
  );
  if (input instanceof HTMLInputElement) input.focus();
}

function MapEmptyNotice({
  hasFilters,
  onClear,
}: {
  hasFilters: boolean;
  onClear: () => void;
}) {
  function runAndMoveFocus(action: () => void) {
    action();
    requestAnimationFrame(focusSearchInput);
  }

  // En el teléfono queda por debajo de la hoja (z 450): abierta, ella ya muestra su propio aviso.
  return (
    <div className="frame-pop absolute inset-x-4 bottom-48 z-[440] flex flex-col items-center gap-3 px-4 py-3 text-center text-sm font-semibold text-ink md:bottom-6 md:z-[500] md:flex-row md:justify-center md:text-left">
      <p role="status">Todavía no hay publicaciones en esta zona</p>
      {hasFilters ? (
        <Button
          variant="secondary"
          onClick={() => runAndMoveFocus(onClear)}
          className="shrink-0"
        >
          Quitar filtros
        </Button>
      ) : (
        <ButtonLink href="/publicar" variant="secondary" className="shrink-0">
          Publicar algo
        </ButtonLink>
      )}
    </div>
  );
}
