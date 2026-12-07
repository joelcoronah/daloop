import { cn } from "@/lib/cn";
import { CATEGORIES, CATEGORY_LABEL, LISTING_TYPE_LABEL, LISTING_TYPES } from "@/lib/constants";
import type { ListingCategory, ListingType } from "@/lib/types";
import { TypeIcon } from "@/components/ui/type-icon";

const CHIP_BASE =
  "inline-flex h-10 shrink-0 cursor-pointer items-center rounded-full px-3.5 text-sm font-extrabold ring-2 ring-ink transition-colors duration-150";
const CHIP_PRESSED = "shadow-[2px_2px_0_var(--color-ink)]";

export function ListingFilters({
  idPrefix,
  query,
  type,
  category,
  onQueryChange,
  onTypeChange,
  onCategoryChange,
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
          className="h-11 w-full rounded-full bg-surface pr-4 pl-11 text-base font-semibold shadow-card ring-2 ring-ink placeholder:font-medium placeholder:text-muted"
        />
      </div>
      <div
        className={cn(
          "flex gap-2 overflow-x-auto px-0.5 pt-0.5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          variant === "inline" && "min-w-0 flex-1",
        )}
        role="group"
        aria-label="Filtros"
      >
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
      {types.map((item) => {
        const selected = item === type;
        return (
          <button
            key={item}
            type="button"
            aria-pressed={selected}
            onClick={() => onTypeChange(item)}
            className={cn(
              CHIP_BASE,
              "gap-1.5",
              selected && CHIP_PRESSED,
              selected && "on-color text-white",
              selected && item === "todos" && "bg-ink",
              selected && item === "regalo" && "bg-regalo",
              selected && item === "trueque" && "bg-trueque",
              selected && item === "prestamo" && "bg-prestamo",
              !selected && "bg-surface",
              !selected && item === "todos" && "text-ink",
              !selected && item === "regalo" && "text-regalo",
              !selected && item === "trueque" && "text-trueque",
              !selected && item === "prestamo" && "text-prestamo",
            )}
          >
            {item === "todos" ? null : <TypeIcon type={item} className="h-4 w-4" />}
            {item === "todos" ? "Todos" : LISTING_TYPE_LABEL[item]}
          </button>
        );
      })}
      <span className="mx-0.5 w-0.5 shrink-0 self-stretch rounded-full bg-ink/20" aria-hidden="true" />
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
      className={cn(
        CHIP_BASE,
        selected ? cn("bg-primary-soft text-primary-strong", CHIP_PRESSED) : "bg-surface text-muted",
      )}
    >
      {children}
    </button>
  );
}
