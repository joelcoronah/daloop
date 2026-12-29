"use client";

import { DealLine, getDealTerms } from "@/components/listings/deal-terms";
import { ListingTypeBadge } from "@/components/ui/badge";
import { ListingResults } from "@/components/listings/listing-results";
import { cn } from "@/lib/cn";
import { CATEGORY_LABEL, PLACEHOLDER_PHOTO } from "@/lib/constants";
import { getMapViewRequests, subscribeToMapViewRequests } from "@/lib/map-view-request";
import type { Listing } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore, type PointerEvent } from "react";

/** Píxeles para distinguir un arrastre de un toque, y para que al soltar cambie de posición. */
const DRAG_START = 6;
const DRAG_COMMIT = 24;

export function ListingSheet({
  title,
  filterKey,
  listings,
  selected,
  onClearSelection,
}: {
  title: string;
  /** Cambia con los filtros: la lista vuelve arriba. */
  filterKey: string;
  listings: Listing[];
  selected: Listing | null;
  onClearSelection: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  // Por id: cada consulta trae copias nuevas del mismo objeto, y eso no es una selección nueva.
  const selectedId = selected?.id ?? null;
  const [trackedSelection, setTrackedSelection] = useState(selectedId);
  const mapRequests = useSyncExternalStore(subscribeToMapViewRequests, getMapViewRequests, getMapViewRequests);
  const [trackedMapRequests, setTrackedMapRequests] = useState(mapRequests);
  const [dragging, setDragging] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ pointerId: number; startY: number; startHeight: number } | null>(null);
  // El navegador puede lanzar un clic al soltar: no debe abrir la publicación ni alternar la hoja.
  const moved = useRef(false);

  if (trackedSelection !== selectedId) {
    setTrackedSelection(selectedId);
    if (selectedId) setExpanded(false);
  }

  // Tocar "Explorar" en la barra inferior baja la hoja para ver el mapa.
  if (trackedMapRequests !== mapRequests) {
    setTrackedMapRequests(mapRequests);
    setExpanded(false);
  }

  const preview = selected ?? listings[0] ?? null;

  // Durante el arrastre la lista ya se ve, para saber qué hay debajo.
  const showList = expanded || dragging;

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    // Un segundo dedo no interrumpe el arrastre en curso.
    if (!event.isPrimary || event.button !== 0 || !sheetRef.current) return;
    moved.current = false;
    // Abierta, solo se arrastra desde la cabecera: el resto es la lista y tiene su propio scroll.
    const onHandle = event.target instanceof Element && event.target.closest("[data-sheet-handle]") !== null;
    if (expanded && !onHandle) return;
    gesture.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startHeight: sheetRef.current.offsetHeight,
    };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const sheet = sheetRef.current;
    const start = gesture.current;
    if (!sheet || !start || start.pointerId !== event.pointerId) return;
    const delta = event.clientY - start.startY;
    if (!moved.current) {
      // El ratón se soltó fuera de la hoja: no hay arrastre.
      if (event.buttons === 0) {
        gesture.current = null;
        return;
      }
      if (Math.abs(delta) < DRAG_START) return;
      moved.current = true;
      // La tarjeta desaparece al mostrar la lista: la hoja se queda con el gesto.
      sheet.setPointerCapture(event.pointerId);
      sheet.style.transition = "none";
      setDragging(true);
    }
    sheet.style.height = `${start.startHeight - delta}px`;
  }

  function endGesture(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    if (!start || start.pointerId !== event.pointerId) return;
    gesture.current = null;
    if (!moved.current) return;
    if (sheetRef.current) {
      sheetRef.current.style.transition = "";
      sheetRef.current.style.height = "";
    }
    setDragging(false);
    if (event.type === "pointercancel") return;
    const delta = event.clientY - start.startY;
    if (Math.abs(delta) >= DRAG_COMMIT) setExpanded(delta < 0);
  }

  return (
    <div
      ref={sheetRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endGesture}
      onPointerCancel={endGesture}
      onDragStart={(event) => event.preventDefault()}
      onClickCapture={(event) => {
        // `detail` es 0 cuando el clic viene del teclado.
        if (!moved.current || event.detail === 0) return;
        moved.current = false;
        event.preventDefault();
        event.stopPropagation();
      }}
      onWheel={(event) => {
        if (!expanded && event.deltaY > 0) setExpanded(true);
      }}
      className={cn(
        "absolute inset-x-0 bottom-0 z-[450] flex max-h-[calc(100%-7rem)] min-h-44 flex-col overflow-hidden rounded-t-[1.75rem] bg-paper shadow-soft transition-[height] duration-200 ease-out md:hidden",
        // Sin touch-none el navegador toma el gesto como scroll y lo cancela.
        expanded ? "h-[calc(100%-7rem)]" : "h-44 touch-none",
      )}
    >
      <button
        type="button"
        data-sheet-handle
        aria-expanded={expanded}
        onClick={() => setExpanded((current) => !current)}
        className="flex w-full shrink-0 cursor-pointer touch-none flex-col items-center px-4 pt-2 focus-visible:-outline-offset-[3px]"
      >
        <span className="h-1.5 w-12 rounded-control bg-line-strong/50" />
        <span className="flex w-full items-center justify-between gap-2 py-2">
          <span className="min-w-0 truncate font-display text-lg font-semibold tracking-tight">{title}</span>
          <span className="shrink-0 rounded-control bg-primary-soft px-2.5 py-0.5 text-sm font-medium text-primary-strong">
            {listings.length} {listings.length === 1 ? "publicación" : "publicaciones"}
          </span>
        </span>
      </button>
      {showList ? (
        <div key={filterKey} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-1 pb-4">
          <ListingResults listings={listings} />
        </div>
      ) : preview ? (
        <div className="frame mx-3 mb-3 flex items-center gap-2 p-2">
          <Link href={`/publicaciones/${preview.id}`} className="flex min-w-0 flex-1 items-center gap-3">
            <span className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-xl bg-line">
              <Image src={preview.photos[0] ?? PLACEHOLDER_PHOTO} alt="" fill sizes="72px" className="object-cover" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[1.0625rem] font-semibold">{preview.title}</span>
              <span className="mt-0.5 flex items-center gap-2">
                <ListingTypeBadge type={preview.type} />
                <span className="truncate text-xs font-medium text-muted">
                  {preview.zone}, {preview.city}
                </span>
              </span>
              {getDealTerms(preview) ? (
                <DealLine listing={preview} className="mt-0.5" />
              ) : (
                <span className="mt-0.5 block truncate text-sm text-muted">
                  {CATEGORY_LABEL[preview.category]}
                </span>
              )}
            </span>
          </Link>
          {selected ? (
            <button
              type="button"
              aria-label="Cerrar"
              onClick={onClearSelection}
              className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-control text-ink hover:bg-primary-soft"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          ) : null}
        </div>
      ) : (
        <p className="px-4 pb-4 text-sm font-medium text-muted">Todavía no hay publicaciones en esta zona</p>
      )}
    </div>
  );
}
