import { cn } from "@/lib/cn";

/** Inicial de la persona sobre `primary-soft`. Decorativo: el nombre siempre va al lado. */
export function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-thumb bg-primary-soft font-display font-semibold text-primary ring-1 ring-line",
        size === "md" ? "h-11 w-11 text-base" : "h-8 w-8 text-sm",
      )}
    >
      {name.trim().charAt(0).toUpperCase() || "?"}
    </span>
  );
}
