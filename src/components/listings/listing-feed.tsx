"use client";

import { ListingTypeBadge } from "@/components/ui/badge";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";
import { cn } from "@/lib/cn";
import { errorMessage, getListings } from "@/lib/api";
import { CATEGORY_LABEL } from "@/lib/constants";
import { formatShortDate } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const PAGE_SIZE = 5;

function pageHref(page: number): string {
  return page <= 1 ? "/" : `/?pagina=${page}`;
}

export function ListingFeedSkeleton() {
  return (
    <div role="status" aria-live="polite" className="mt-5 space-y-3">
      <span className="sr-only">Cargando publicaciones</span>
      {Array.from({ length: PAGE_SIZE }, (_, index) => (
        <div key={index} className="h-24 animate-pulse rounded-2xl bg-line/80 motion-reduce:animate-none" />
      ))}
    </div>
  );
}

export function ListingFeed() {
  const searchParams = useSearchParams();
  const requested = Number(searchParams.get("pagina"));
  const page = Number.isFinite(requested) && requested >= 1 ? Math.floor(requested) : 1;
  const listings = useQuery({
    queryKey: queryKeys.listings({}),
    queryFn: () => getListings(),
  });

  if (listings.isPending) return <ListingFeedSkeleton />;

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

  const total = listings.data.length;
  if (total === 0) {
    return (
      <div className="mt-5">
        <EmptyState
          title="Todavía no hay publicaciones en esta zona"
          description="Cuando alguien regale, preste o cambie algo cerca, va a aparecer aquí."
        />
      </div>
    );
  }

  const pageCount = Math.ceil(total / PAGE_SIZE);
  if (page > pageCount) {
    return (
      <div className="mt-5">
        <EmptyState
          title="Esta página está vacía"
          description="No hay más publicaciones por aquí."
          action={
            <Link
              href="/"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full bg-primary px-4 text-sm font-bold text-white"
            >
              Volver a la primera
            </Link>
          }
        />
      </div>
    );
  }

  const start = (page - 1) * PAGE_SIZE;
  const visible = listings.data.slice(start, start + PAGE_SIZE);
  const end = start + visible.length;

  return (
    <div className="mt-5">
      <p className="mb-3 text-sm font-semibold text-muted">
        {start + 1}–{end} de {total}
      </p>
      <ul className="space-y-3">
        {visible.map((listing) => (
          <li key={listing.id}>
            <Link
              href={`/publicaciones/${listing.id}`}
              className="flex min-h-11 cursor-pointer gap-3 rounded-2xl bg-surface p-3 ring-1 ring-line transition-colors duration-200 hover:bg-primary-soft/50 active:bg-primary-soft"
            >
              <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-line">
                <Image src={listing.photos[0]} alt="" fill sizes="64px" className="object-cover" />
              </span>
              <span className="min-w-0 py-0.5">
                <span className="line-clamp-2 font-extrabold leading-snug">{listing.title}</span>
                <span className="mt-1 flex flex-wrap items-center gap-2">
                  <ListingTypeBadge type={listing.type} />
                  <span className="text-xs font-semibold text-muted">{CATEGORY_LABEL[listing.category]}</span>
                </span>
                <span className="mt-1 block text-sm text-muted">
                  {listing.zone}, {listing.city} · {formatShortDate(listing.publishedAt)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <nav aria-label="Páginas" className="mt-5">
        <ol className="flex flex-wrap justify-center gap-2">
          {Array.from({ length: pageCount }, (_, index) => {
            const number = index + 1;
            const current = number === page;
            return (
              <li key={number}>
                <Link
                  href={pageHref(number)}
                  aria-label={`Página ${number}`}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "grid h-11 w-11 cursor-pointer place-items-center rounded-full text-sm font-bold transition-colors duration-200",
                    current
                      ? "bg-primary text-white"
                      : "bg-surface text-ink ring-1 ring-line hover:bg-primary-soft active:bg-primary-soft",
                  )}
                >
                  {number}
                </Link>
              </li>
            );
          })}
        </ol>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {page > 1 ? (
            <Link
              href={pageHref(page - 1)}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-surface text-sm font-bold ring-1 ring-line transition-colors duration-200 hover:bg-primary-soft active:bg-primary-soft"
            >
              Anterior
            </Link>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-surface text-sm font-bold text-muted ring-1 ring-line"
            >
              Anterior
            </button>
          )}
          {page < pageCount ? (
            <Link
              href={pageHref(page + 1)}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-primary text-sm font-bold text-white transition-opacity duration-200 hover:bg-primary-strong active:opacity-80"
            >
              Siguiente
            </Link>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-surface text-sm font-bold text-muted ring-1 ring-line"
            >
              Siguiente
            </button>
          )}
        </div>
      </nav>
      <p className="mt-6 text-center text-sm">
        <Link href="/ranking" className="cursor-pointer font-bold text-primary">
          Ranking de tu ciudad
        </Link>
      </p>
    </div>
  );
}
