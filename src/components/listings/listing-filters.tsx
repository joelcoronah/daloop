"use client";

import { cn } from "@/lib/cn";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CATEGORIES, CATEGORY_LABEL, LISTING_TYPE_LABEL, LISTING_TYPES } from "@/lib/constants";
import type { ListingCategory, ListingType } from "@/lib/types";
import { TypeIcon } from "@/components/ui/type-icon";

/** Todos los controles de la barra de filtros miden 40 px de alto para quedar alineados. */
const CHIP_BASE =
  "inline-flex h-10 shrink-0 cursor-pointer items-center rounded-full px-3.5 text-sm font-medium transition-colors duration-150";
const CHIP_IDLE = "text-ink hover:bg-line/60";
const CHIP_SELECTED = "bg-primary-soft font-semibold text-primary-strong ring-1 ring-primary";
const CHIP_REGION = "bg-surface text-ink shadow-soft hover:bg-paper";
const SEGMENT_BASE =
  "inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-control px-3.5 text-sm font-medium transition-colors duration-150";
const SEGMENT_IDLE = "text-muted hover:text-ink";
const SEGMENT_SELECTED =
  "bg-surface font-semibold text-ink shadow-[0_1px_3px_rgb(15_31_51/0.18)] ring-1 ring-line-strong";

type TypeValue = ListingType | "todos";
type CategoryValue = ListingCategory | "todas";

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
  type: TypeValue;
  category: CategoryValue;
  onQueryChange: (value: string) => void;
  onTypeChange: (value: TypeValue) => void;
  onCategoryChange: (value: CategoryValue) => void;
  /** Región elegida y acción para cambiarla. Si no se pasan, no se muestra el chip. */
  regionName?: string | null;
  onRegionClick?: () => void;
  /**
   * `panel`: cabecera de la columna de resultados en escritorio. Tres filas: buscador y estado,
   * tipo a todo el ancho y franja de categorías. `stack`/`strip`: buscador y una sola franja con scroll.
   */
  variant?: "stack" | "panel" | "strip";
  className?: string;
}) {
  const search = <SearchField id={`${idPrefix}-buscar`} query={query} onQueryChange={onQueryChange} />;
  const region = onRegionClick ? <RegionChip regionName={regionName} onClick={onRegionClick} /> : null;
  const categories = <CategoryChips category={category} onCategoryChange={onCategoryChange} />;

  if (variant === "panel") {
    return (
      <div className={cn("space-y-2", className)}>
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">{search}</div>
          {region}
        </div>
        <TypeSegment type={type} onTypeChange={onTypeChange} fill />
        {/* La franja lleva 8 px de margen interno para el foco; los márgenes negativos lo compensan y la alinean con el buscador. */}
        <ScrollStrip label="Categoría" className="-mx-2 -mt-2 -mb-2">
          {categories}
        </ScrollStrip>
      </div>
    );
  }

  const typeSegment = <TypeSegment type={type} onTypeChange={onTypeChange} />;

  return (
    <div className={cn("space-y-2", className)}>
      {search}
      <ScrollStrip>
        {region}
        {typeSegment}
        <span className="mx-0.5 w-0.5 shrink-0 self-stretch rounded-full bg-line" aria-hidden="true" />
        {categories}
      </ScrollStrip>
    </div>
  );
}

/** Ancho del desvanecido en el borde de la franja que indica que hay más filtros. */
const FADE = "2.5rem";

/**
 * Franja con scroll horizontal y la barra oculta. Desvanece el borde por el que queda contenido,
 * para que se entienda que se puede deslizar. El scroll-padding evita que el chip con foco quede bajo el desvanecido.
 */
function ScrollStrip({
  label = "Filtros",
  className,
  children,
}: {
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false });

  useEffect(() => {
    const strip = ref.current;
    if (!strip) return;
    const update = () => {
      const max = strip.scrollWidth - strip.clientWidth;
      const next = { start: strip.scrollLeft > 1, end: strip.scrollLeft < max - 1 };
      setEdges((prev) => (prev.start === next.start && prev.end === next.end ? prev : next));
    };
    update();
    strip.addEventListener("scroll", update, { passive: true });
    // Observa también a los hijos: el nombre del estado cambia el ancho del contenido, no el de la franja.
    const observer = new ResizeObserver(update);
    observer.observe(strip);
    for (const child of Array.from(strip.children)) observer.observe(child);
    return () => {
      strip.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const mask = `linear-gradient(to right, ${edges.start ? `transparent, #000 ${FADE}` : "#000"}, ${
    edges.end ? `#000 calc(100% - ${FADE}), transparent` : "#000"
  })`;

  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className={cn(
        "flex scroll-px-10 gap-2 overflow-x-auto px-2 pt-2 pb-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      {children}
    </div>
  );
}

function SearchField({
  id,
  query,
  onQueryChange,
}: {
  id: string;
  query: string;
  onQueryChange: (value: string) => void;
}) {
  return (
    <div className="relative">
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
      <label htmlFor={id} className="sr-only">
        Buscar publicaciones
      </label>
      <input
        id={id}
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Buscar en tu zona"
        autoComplete="off"
        className="h-10 w-full rounded-full bg-surface pr-4 pl-11 text-base font-medium ring-1 ring-line-strong placeholder:font-medium placeholder:text-muted"
      />
    </div>
  );
}

function RegionChip({ regionName, onClick }: { regionName?: string | null; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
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
  );
}

function TypeSegment({
  type,
  onTypeChange,
  fill = false,
}: {
  type: TypeValue;
  onTypeChange: (value: TypeValue) => void;
  /** Ocupa todo el ancho y reparte los segmentos por igual. */
  fill?: boolean;
}) {
  const types: TypeValue[] = ["todos", ...LISTING_TYPES];

  return (
    <div
      role="group"
      aria-label="Tipo"
      className={cn(
        "h-10 shrink-0 items-center gap-0.5 rounded-control bg-line p-1",
        fill ? "flex w-full" : "inline-flex",
      )}
    >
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
              // El icono distingue el tipo: nunca se encoge. Desde ~780 px el texto y el icono caben con 4 px de margen.
              fill && "min-w-0 flex-1 justify-center gap-1 px-1 [&>svg]:shrink-0",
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
  );
}

function CategoryChips({
  category,
  onCategoryChange,
}: {
  category: CategoryValue;
  onCategoryChange: (value: CategoryValue) => void;
}) {
  return (
    <>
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
