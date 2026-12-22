import { ListingCard } from "@/components/listings/listing-card";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import type { Listing } from "@/lib/types";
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
        action={
          <ButtonLink href="/publicar" variant="secondary">
            Publicar algo
          </ButtonLink>
        }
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
            <ListingCard listing={listing} />
          </li>
        ))}
      </ul>
      {remaining > 0 ? (
        <div ref={sentinelRef} className="mt-4 flex justify-center">
          <Button
            variant="secondary"
            onClick={() => setCount((current) => Math.min(current + BATCH, listings.length))}
          >
            Cargar más
          </Button>
        </div>
      ) : null}
      <p className="mt-5 text-center text-sm">
        <Link href="/ranking" className="cursor-pointer font-semibold text-primary">
          Ranking de tu ciudad
        </Link>
      </p>
    </div>
  );
}
