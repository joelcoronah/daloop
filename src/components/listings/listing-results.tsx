import { ListingTypeBadge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/cn";
import { CATEGORY_LABEL } from "@/lib/constants";
import { formatShortDate } from "@/lib/format";
import type { Listing } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

const PAGE_SIZE = 5;

export function ListingResults({
  listings,
  page,
  onPageChange,
}: {
  listings: Listing[];
  page: number;
  onPageChange: (page: number) => void;
}) {
  if (listings.length === 0) {
    return (
      <EmptyState
        title="Todavía no hay publicaciones en esta zona"
        description="Prueba con otra búsqueda o con otro tipo."
      />
    );
  }

  const pageCount = Math.ceil(listings.length / PAGE_SIZE);
  const current = Math.min(page, pageCount);
  const start = (current - 1) * PAGE_SIZE;
  const visible = listings.slice(start, start + PAGE_SIZE);

  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-muted">
        {start + 1}–{start + visible.length} de {listings.length}
      </p>
      <ul className="space-y-3">
        {visible.map((listing) => (
          <li key={listing.id}>
            <Link
              href={`/publicaciones/${listing.id}`}
              className="flex min-h-11 cursor-pointer gap-3 rounded-2xl bg-surface p-3 ring-1 ring-line transition-colors duration-200 hover:bg-primary-soft/50 active:bg-primary-soft"
            >
              <span className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-line">
                <Image src={listing.photos[0]} alt="" fill sizes="112px" className="object-cover" />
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
      {pageCount > 1 ? (
        <nav aria-label="Páginas" className="mt-4">
          <ol className="flex flex-wrap justify-center gap-1.5">
            {Array.from({ length: pageCount }, (_, index) => {
              const number = index + 1;
              const active = number === current;
              return (
                <li key={number}>
                  <button
                    type="button"
                    aria-label={`Página ${number}`}
                    aria-current={active ? "page" : undefined}
                    onClick={() => onPageChange(number)}
                    className={cn(
                      "grid h-9 w-9 cursor-pointer place-items-center rounded-full text-sm font-bold transition-colors duration-200",
                      active
                        ? "bg-primary text-white"
                        : "bg-surface text-ink ring-1 ring-line hover:bg-primary-soft",
                    )}
                  >
                    {number}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      ) : null}
      <p className="mt-5 text-center text-sm">
        <Link href="/ranking" className="cursor-pointer font-bold text-primary">
          Ranking de tu ciudad
        </Link>
      </p>
    </div>
  );
}
