import { cn } from "@/lib/cn";
import { CATEGORIES, CATEGORY_LABEL, LISTING_TYPE_LABEL, LISTING_TYPES } from "@/lib/constants";
import type { ListingCategory, ListingType } from "@/lib/types";
import { TypeIcon } from "@/components/ui/type-icon";

const CHIP_BASE =
  "inline-flex h-9 shrink-0 cursor-pointer items-center rounded-full px-3.5 text-sm font-medium transition-colors duration-150";
const CHIP_IDLE = "text-ink hover:bg-line/60";
const CHIP_SELECTED = "bg-primary-soft font-semibold text-primary-strong ring-1 ring-primary";
const CHIP_REGION = "bg-surface text-ink shadow-soft hover:bg-paper";
const SEGMENT_BASE =
  "inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-control px-3.5 text-sm font-medium transition-colors duration-150";
const SEGMENT_IDLE = "text-muted hover:text-ink";
const SEGMENT_SELECTED =
  "bg-surface font-semibold text-ink shadow-[0_1px_3px_rgb(15_31_51/0.18)] ring-1 ring-line-strong";

export function ListingFilters({
  idPrefix,
  query,
  type,
  category,
  onQueryChange,
  onTypeChange,
  onCategoryChange,
  regionName,
  onRegionClick,
  variant = "stack",
  className,
}: {
  idPrefix: string;
  query: string;
  type: ListingType | "todos";
  category: ListingCategory | "todas";
  onQueryChange: (value: string) => void;
  onTypeChange: (value: ListingType | "todos") => void;
  onCategoryChange: (value: ListingCategory | "todas") => void;
  /** Región elegida y acción para cambiarla. Si no se pasan, no se muestra el chip. */
  regionName?: string | null;
  onRegionClick?: () => void;
  variant?: "stack" | "inline" | "strip";
  className?: string;
}) {
  const searchId = `${idPrefix}-buscar`;
  const chips = <FilterChips type={type} category={category} onTypeChange={onTypeChange} onCategoryChange={onCategoryChange} />;

  return (
    <div className={cn(variant === "inline" ? "flex min-w-0 flex-1 items-center gap-2" : "space-y-2", className)}>
      <div className={cn("relative", variant === "inline" && "w-52 shrink-0")}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-muted"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
        <label htmlFor={searchId} className="sr-only">
          Buscar publicaciones
        </label>
        <input
          id={searchId}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Buscar en tu zona"
          autoComplete="off"
          className="h-11 w-full rounded-full bg-surface pr-4 pl-11 text-base font-medium ring-1 ring-line-strong placeholder:font-medium placeholder:text-muted"
        />
      </div>
      <div
        className={cn(
          "flex gap-2 overflow-x-auto px-2 pt-2 pb-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          variant === "inline" && "min-w-0 flex-1",
        )}
        role="group"
        aria-label="Filtros"
      >
        {onRegionClick ? (
          <button
            type="button"
            onClick={onRegionClick}
            aria-label={regionName ? `Estado: ${regionName}. Cambiar estado` : "Elegir estado"}
            className={cn(CHIP_BASE, CHIP_REGION, "gap-1.5")}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-primary" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {regionName ?? "Elegir estado"}
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-muted" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        ) : null}
        {chips}
      </div>
    </div>
  );
}

function FilterChips({
  type,
  category,
  onTypeChange,
  onCategoryChange,
}: {
  type: ListingType | "todos";
  category: ListingCategory | "todas";
  onTypeChange: (value: ListingType | "todos") => void;
  onCategoryChange: (value: ListingCategory | "todas") => void;
}) {
  const types: Array<ListingType | "todos"> = ["todos", ...LISTING_TYPES];

  return (
    <>
      <div role="group" aria-label="Tipo" className="inline-flex h-11 shrink-0 items-center gap-0.5 rounded-control bg-line p-1">
        {types.map((item) => {
          const selected = item === type;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={selected}
              onClick={() => onTypeChange(item)}
              className={cn(
                SEGMENT_BASE,
                selected ? SEGMENT_SELECTED : SEGMENT_IDLE,
                item === "regalo" && "[&>svg]:text-regalo",
                item === "trueque" && "[&>svg]:text-trueque",
                item === "prestamo" && "[&>svg]:text-prestamo",
              )}
            >
              {item === "todos" ? null : <TypeIcon type={item} className="h-4 w-4" />}
              {item === "todos" ? "Todos" : LISTING_TYPE_LABEL[item]}
            </button>
          );
        })}
      </div>
      <span className="mx-0.5 w-0.5 shrink-0 self-stretch rounded-full bg-line" aria-hidden="true" />
      <FilterChip selected={category === "todas"} onClick={() => onCategoryChange("todas")}>
        Todas
      </FilterChip>
      {CATEGORIES.map((item) => (
        <FilterChip key={item} selected={category === item} onClick={() => onCategoryChange(item)}>
          {CATEGORY_LABEL[item]}
        </FilterChip>
      ))}
    </>
  );
}

function FilterChip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(CHIP_BASE, selected ? CHIP_SELECTED : CHIP_IDLE)}
    >
      {children}
    </button>
  );
}
