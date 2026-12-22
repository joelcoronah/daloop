import { DealLine } from "@/components/listings/deal-terms";
import { ListingTypeBadge } from "@/components/ui/badge";
import { CATEGORY_LABEL, PLACEHOLDER_PHOTO } from "@/lib/constants";
import { formatShortDate } from "@/lib/format";
import type { Listing } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={`/publicaciones/${listing.id}`}
      className="frame flex min-h-11 cursor-pointer gap-3 p-2.5 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
    >
      <span className="relative size-28 shrink-0 overflow-hidden rounded-xl bg-line">
        <Image src={listing.photos[0] ?? PLACEHOLDER_PHOTO} alt="" fill sizes="112px" className="object-cover" />
      </span>
      <span className="min-w-0 py-1">
        <span className="line-clamp-2 text-[1.0625rem] font-semibold leading-snug break-words">{listing.title}</span>
        <span className="mt-1.5 flex flex-wrap items-center gap-2">
          <ListingTypeBadge type={listing.type} />
          <span className="text-xs font-semibold text-muted">{CATEGORY_LABEL[listing.category]}</span>
        </span>
        <DealLine listing={listing} className="mt-1" />
        <span className="mt-1 block truncate text-sm text-muted">
          {listing.zone}, {listing.city} · {formatShortDate(listing.publishedAt)}
        </span>
      </span>
    </Link>
  );
}
