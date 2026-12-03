"use client";

import { ListingTypeBadge } from "@/components/ui/badge";
import { ListingResults } from "@/components/listings/listing-results";
import { CATEGORY_LABEL } from "@/lib/constants";
import type { Listing } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

export function ListingSheet({
  listings,
  selected,
  onClearSelection,
}: {
  listings: Listing[];
  selected: Listing | null;
  onClearSelection: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [trackedSelection, setTrackedSelection] = useState(selected);
  const startY = useRef(0);
  const dragged = useRef(false);

  if (trackedSelection !== selected) {
    setTrackedSelection(selected);
    if (selected) setExpanded(false);
  }

  const preview = selected ?? listings[0] ?? null;

  return (
    <div
      className={
        expanded
          ? "absolute inset-x-0 bottom-0 top-28 z-[450] flex flex-col rounded-t-3xl bg-paper shadow-[0_-8px_24px_rgba(28,25,23,.12)] ring-1 ring-line md:hidden"
          : "absolute inset-x-0 bottom-0 z-[450] flex h-40 flex-col rounded-t-3xl bg-paper shadow-[0_-8px_24px_rgba(28,25,23,.12)] ring-1 ring-line md:hidden"
      }
    >
      <button
        type="button"
        aria-expanded={expanded}
        onPointerDown={(event) => {
          startY.current = event.clientY;
          dragged.current = false;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={(event) => {
          const delta = event.clientY - startY.current;
          if (delta < -24) {
            dragged.current = true;
            setExpanded(true);
          } else if (delta > 24) {
            dragged.current = true;
            setExpanded(false);
          }
        }}
        onClick={() => {
          if (dragged.current) {
            dragged.current = false;
            return;
          }
          setExpanded((current) => !current);
        }}
        className="flex w-full cursor-pointer flex-col items-center px-4 pt-2"
      >
        <span className="h-1.5 w-10 rounded-full bg-line" />
        <span className="py-2 text-sm font-extrabold">
          Quédate con esto · {listings.length}{" "}
          {listings.length === 1 ? "publicación" : "publicaciones"}
        </span>
      </button>
      {expanded ? (
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
          <ListingResults listings={listings} />
        </div>
      ) : preview ? (
        <div className="flex items-center gap-2 px-3 pb-3">
          <Link href={`/publicaciones/${preview.id}`} className="flex min-w-0 flex-1 items-center gap-3">
            <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-line">
              <Image src={preview.photos[0]} alt="" fill sizes="64px" className="object-cover" />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-extrabold">{preview.title}</span>
              <span className="mt-0.5 flex items-center gap-2">
                <ListingTypeBadge type={preview.type} />
                <span className="truncate text-xs font-semibold text-muted">
                  {CATEGORY_LABEL[preview.category]}
                </span>
              </span>
              <span className="mt-0.5 block truncate text-sm text-muted">
                {preview.zone}, {preview.city}
              </span>
            </span>
          </Link>
          {selected ? (
            <button
              type="button"
              aria-label="Cerrar"
              onClick={onClearSelection}
              className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full text-ink"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          ) : null}
        </div>
      ) : (
        <p className="px-4 pb-4 text-sm font-semibold text-muted">Todavía no hay publicaciones en esta zona</p>
      )}
    </div>
  );
}
