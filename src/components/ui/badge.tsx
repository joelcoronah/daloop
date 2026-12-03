import { cn } from "@/lib/cn";
import type { ReactNode } from "react";
import { LISTING_TYPE_LABEL } from "@/lib/constants";
import type { ListingType } from "@/lib/types";

const tones: Record<ListingType | "neutral", string> = {
  regalo: "bg-regalo-soft text-regalo",
  trueque: "bg-trueque-soft text-trueque",
  prestamo: "bg-prestamo-soft text-prestamo",
  neutral: "bg-paper text-muted",
};

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: ListingType | "neutral";
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ListingTypeBadge({ type }: { type: ListingType }) {
  return <Badge tone={type}>{LISTING_TYPE_LABEL[type]}</Badge>;
}
