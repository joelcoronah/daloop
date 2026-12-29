import { DealLine } from "@/components/listings/deal-terms";
import { ListingTypeBadge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import { CATEGORY_LABEL, PLACEHOLDER_PHOTO } from "@/lib/constants";
import type { Listing } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

export function ListingPeek({
  listing,
  onClose,
  className,
}: {
  listing: Listing;
  onClose: () => void;
  className?: string;
}) {
  return (
    <article className={cn("frame-pop flex gap-3 p-3", className)}>
      <Link href={`/publicaciones/${listing.id}`} className="flex min-w-0 flex-1 gap-3">
        <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-line">
          <Image src={listing.photos[0] ?? PLACEHOLDER_PHOTO} alt="" fill sizes="96px" className="object-cover" />
        </span>
        <span className="min-w-0 py-0.5">
          <span className="line-clamp-2 text-[1.0625rem] font-semibold leading-snug">{listing.title}</span>
          <span className="mt-1 flex flex-wrap items-center gap-2">
            <ListingTypeBadge type={listing.type} />
            <span className="text-xs font-medium text-muted">{CATEGORY_LABEL[listing.category]}</span>
          </span>
          <DealLine listing={listing} className="mt-1" />
          <span className="mt-1 block text-sm text-muted">
            {listing.zone}, {listing.city}
          </span>
        </span>
      </Link>
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar"
        className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-control text-ink hover:bg-primary-soft"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </article>
  );
}
