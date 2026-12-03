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
  className,
}: {
  idPrefix: string;
  query: string;
  type: ListingType | "todos";
  category: ListingCategory | "todas";
  onQueryChange: (value: string) => void;
  onTypeChange: (value: ListingType | "todos") => void;
  onCategoryChange: (value: ListingCategory | "todas") => void;
  className?: string;
}) {
  const searchId = `${idPrefix}-buscar`;
  const types: Array<ListingType | "todos"> = ["todos", ...LISTING_TYPES];

  return (
    <div className={cn("space-y-2", className)}>
      <div>
        <label htmlFor={searchId} className="sr-only">
          Buscar publicaciones
        </label>
        <input
          id={searchId}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Buscar en tu zona"
          autoComplete="off"
          className="min-h-11 w-full rounded-xl bg-surface px-3 text-sm ring-1 ring-line"
        />
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Tipo">
        {types.map((item) => {
          const selected = item === type;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={selected}
              onClick={() => onTypeChange(item)}
              className={cn(
                "inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-full px-3 text-sm font-bold transition-opacity duration-150 active:opacity-80",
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
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Categoría">
        <FilterChip selected={category === "todas"} onClick={() => onCategoryChange("todas")}>
          Todas
        </FilterChip>
        {CATEGORIES.map((item) => (
          <FilterChip key={item} selected={category === item} onClick={() => onCategoryChange(item)}>
            {CATEGORY_LABEL[item]}
          </FilterChip>
        ))}
      </div>
    </div>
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
        "inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-full px-3 text-sm font-bold transition-opacity duration-150 active:opacity-80",
        selected ? "bg-primary text-white" : "bg-surface text-ink ring-1 ring-line",
      )}
    >
      {children}
    </button>
  );
}
