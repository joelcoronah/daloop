"use client";

import { ListingTypeBadge } from "@/components/ui/badge";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";
import { errorMessage, getListings } from "@/lib/api";
import { CATEGORY_LABEL } from "@/lib/constants";
import { formatShortDate } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";

export function ListingFeed() {
  const listings = useQuery({
    queryKey: queryKeys.listings({}),
    queryFn: () => getListings(),
  });

  if (listings.isPending) {
    return (
      <div role="status" aria-live="polite" className="space-y-3">
        <span className="sr-only">Cargando publicaciones</span>
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-24 animate-pulse rounded-2xl bg-line/80" />
        ))}
      </div>
    );
  }

  if (listings.isError) {
    return (
      <ErrorState
        description={errorMessage(listings.error)}
        onRetry={() => {
          void listings.refetch();
        }}
      />
    );
  }

  if (listings.data.length === 0) {
    return (
      <EmptyState
        title="Todavía no hay publicaciones en esta zona"
        description="Cuando alguien regale, preste o cambie algo cerca, va a aparecer aquí."
      />
    );
  }

  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-muted">
        {listings.data.length} publicaciones disponibles o reservadas
      </p>
      <ul className="space-y-3">
        {listings.data.map((listing) => (
          <li key={listing.id}>
            <Link
              href={`/publicaciones/${listing.id}`}
              className="flex gap-3 rounded-2xl bg-surface p-3 shadow-sm ring-1 ring-line"
            >
              <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-line">
                <Image
                  src={listing.photos[0]}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-extrabold">{listing.title}</span>
                <span className="mt-1 flex flex-wrap items-center gap-2">
                  <ListingTypeBadge type={listing.type} />
                  <span className="text-xs font-semibold text-muted">
                    {CATEGORY_LABEL[listing.category]}
                  </span>
                </span>
                <span className="mt-1 block text-sm text-muted">
                  {listing.zone}, {listing.city} · {formatShortDate(listing.publishedAt)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
