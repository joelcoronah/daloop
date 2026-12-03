import { cn } from "@/lib/cn";
import { CATEGORIES, CATEGORY_LABEL, LISTING_TYPE_LABEL, LISTING_TYPES } from "@/lib/constants";
import type { ListingCategory, ListingType } from "@/lib/types";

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
    <div className={cn(variant === "inline" ? "flex min-w-0 flex-1 items-center gap-2" : "space-y-1.5", className)}>
      <div className={cn(variant === "inline" && "w-52 shrink-0")}>
        <label htmlFor={searchId} className="sr-only">
          Buscar publicaciones
        </label>
        <input
          id={searchId}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Buscar en tu zona"
          autoComplete="off"
          className="h-9 w-full rounded-full bg-surface px-3 text-sm ring-1 ring-line"
        />
      </div>
      <div
        className={cn(
          "flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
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
              "inline-flex h-8 shrink-0 cursor-pointer items-center rounded-full px-3 text-sm font-bold transition-opacity duration-150 active:opacity-80",
              selected && item === "todos" && "bg-primary text-white",
              selected && item === "regalo" && "bg-regalo text-white",
              selected && item === "trueque" && "bg-trueque text-white",
              selected && item === "prestamo" && "bg-prestamo text-white",
              !selected && "bg-surface text-ink ring-1 ring-line",
            )}
          >
            {item === "todos" ? "Todos" : LISTING_TYPE_LABEL[item]}
          </button>
        );
      })}
      <span className="mx-0.5 w-px shrink-0 self-stretch bg-line" aria-hidden="true" />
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
        "inline-flex h-8 shrink-0 cursor-pointer items-center rounded-full px-3 text-sm font-bold transition-opacity duration-150 active:opacity-80",
        selected ? "bg-primary text-white" : "bg-surface text-ink ring-1 ring-line",
      )}
    >
      {children}
    </button>
  );
}
