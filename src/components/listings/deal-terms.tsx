import { cn } from "@/lib/cn";
import type { Listing } from "@/lib/types";

/** Lo que decide el trato: qué se busca en un trueque o cuánto dura un préstamo. Un regalo no pide nada. */
export function getDealTerms(
  listing: Pick<Listing, "type" | "wantedInExchange" | "loanDuration">,
): { label: string; value: string } | null {
  const wanted = listing.wantedInExchange?.trim();
  if (listing.type === "trueque" && wanted) return { label: "Busca", value: wanted };
  const duration = listing.loanDuration?.trim();
  if (listing.type === "prestamo" && duration) return { label: "Plazo", value: duration };
  return null;
}

/** Las condiciones en una sola línea, para tarjetas. */
export function DealLine({ listing, className }: { listing: Listing; className?: string }) {
  const terms = getDealTerms(listing);
  if (!terms) return null;
  return (
    <span className={cn("block truncate text-sm font-medium text-ink", className)}>
      <span className="text-muted">{terms.label}:</span> {terms.value}
    </span>
  );
}
