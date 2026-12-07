import { cn } from "@/lib/cn";
import type { ReactNode } from "react";
import { LISTING_TYPE_LABEL } from "@/lib/constants";
import type { ListingType } from "@/lib/types";
import { TypeIcon } from "@/components/ui/type-icon";

const tones: Record<ListingType | "neutral", string> = {
  regalo: "bg-regalo text-white shadow-[0_0_0_1.5px_var(--color-ink)]",
  trueque: "bg-trueque text-white shadow-[0_0_0_1.5px_var(--color-ink)]",
  prestamo: "bg-prestamo text-white shadow-[0_0_0_1.5px_var(--color-ink)]",
  neutral: "bg-paper text-muted ring-1 ring-line",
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
        "inline-flex h-6 items-center gap-1 rounded-full pl-1.5 pr-2.5 text-xs font-extrabold leading-none",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ListingTypeBadge({ type, className }: { type: ListingType; className?: string }) {
  return (
    <Badge tone={type} className={className}>
      <TypeIcon type={type} className="h-3.5 w-3.5" />
      {LISTING_TYPE_LABEL[type]}
    </Badge>
  );
}
