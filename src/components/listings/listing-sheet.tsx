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
          ? "absolute inset-x-0 bottom-0 top-28 z-[450] flex flex-col rounded-t-[1.75rem] bg-paper shadow-[0_-2px_0_var(--color-ink),0_-10px_30px_rgba(20,32,27,.16)] md:hidden"
          : "absolute inset-x-0 bottom-0 z-[450] flex h-44 flex-col rounded-t-[1.75rem] bg-paper shadow-[0_-2px_0_var(--color-ink),0_-10px_30px_rgba(20,32,27,.16)] md:hidden"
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
        className="flex w-full cursor-pointer flex-col items-center px-4 pt-2 focus-visible:-outline-offset-[3px]"
      >
        <span className="h-1.5 w-12 rounded-full bg-line-strong/50" />
        <span className="flex w-full items-center justify-between gap-2 py-2">
          <span className="font-display text-lg font-extrabold tracking-tight">Quédate con esto</span>
          <span className="rounded-full bg-accent px-2.5 py-0.5 text-sm font-extrabold text-ink shadow-[0_0_0_2px_var(--color-ink)]">
            {listings.length} {listings.length === 1 ? "publicación" : "publicaciones"}
          </span>
        </span>
      </button>
      {expanded ? (
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
          <ListingResults listings={listings} />
        </div>
      ) : preview ? (
        <div className="frame mx-3 mb-3 flex items-center gap-2 p-2">
          <Link href={`/publicaciones/${preview.id}`} className="flex min-w-0 flex-1 items-center gap-3">
            <span className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-[0.9rem] bg-line">
              <Image src={preview.photos[0]} alt="" fill sizes="72px" className="object-cover" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[1.0625rem] font-extrabold">{preview.title}</span>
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
              className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full text-ink hover:bg-primary-soft"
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
