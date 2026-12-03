import { ListingTypeBadge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { CATEGORY_LABEL } from "@/lib/constants";
import { formatShortDate } from "@/lib/format";
import type { Listing } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const BATCH = 6;

export function ListingResults({ listings }: { listings: Listing[] }) {
  const [count, setCount] = useState(BATCH);
  const [trackedListings, setTrackedListings] = useState(listings);
  const sentinelRef = useRef<HTMLDivElement>(null);

  if (trackedListings !== listings) {
    setTrackedListings(listings);
    setCount(BATCH);
  }

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || count >= listings.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCount((current) => Math.min(current + BATCH, listings.length));
        }
      },
      { rootMargin: "160px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [count, listings.length]);

  if (listings.length === 0) {
    return (
      <EmptyState
        title="Todavía no hay publicaciones en esta zona"
        description="Prueba con otra búsqueda, otro tipo o mueve el mapa."
      />
    );
  }

  const visible = listings.slice(0, count);
  const remaining = listings.length - visible.length;

  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-muted">
        {visible.length} de {listings.length}
      </p>
      <ul className="space-y-3">
        {visible.map((listing) => (
          <li key={listing.id}>
            <Link
              href={`/publicaciones/${listing.id}`}
              className="flex min-h-11 cursor-pointer gap-3 rounded-2xl bg-surface p-2.5 ring-1 ring-line transition-colors duration-200 hover:bg-primary-soft/50 active:bg-primary-soft"
            >
              <span className="relative size-40 shrink-0 overflow-hidden rounded-xl bg-line">
                <Image src={listing.photos[0]} alt="" fill sizes="160px" className="object-cover" />
              </span>
              <span className="min-w-0 py-1">
                <span className="block truncate font-extrabold leading-snug">{listing.title}</span>
                <span className="mt-1.5 flex flex-wrap items-center gap-2">
                  <ListingTypeBadge type={listing.type} />
                  <span className="text-xs font-semibold text-muted">{CATEGORY_LABEL[listing.category]}</span>
                </span>
                <span className="mt-1 block truncate text-sm text-muted">
                  {listing.zone}, {listing.city} · {formatShortDate(listing.publishedAt)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {remaining > 0 ? (
        <div ref={sentinelRef} className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setCount((current) => Math.min(current + BATCH, listings.length))}
            className="inline-flex h-10 cursor-pointer items-center rounded-full bg-surface px-4 text-sm font-bold text-primary ring-1 ring-line"
          >
            Cargar más
          </button>
        </div>
      ) : null}
      <p className="mt-5 text-center text-sm">
        <Link href="/ranking" className="cursor-pointer font-bold text-primary">
          Ranking de tu ciudad
        </Link>
      </p>
    </div>
  );
}
