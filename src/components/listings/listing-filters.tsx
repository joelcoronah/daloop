"use client";

import { cn } from "@/lib/cn";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  CATEGORIES,
  CATEGORY_LABEL,
  LISTING_TYPE_DESCRIPTION,
  LISTING_TYPE_LABEL,
  LISTING_TYPES,
} from "@/lib/constants";
import type { ListingCategory, ListingType } from "@/lib/types";
import type { SheetOption } from "@/components/ui/option-sheet";
import { CHIP_BASE, CHIP_SELECTED, CHIP_SURFACE, ChevronDownIcon, PickerChip } from "@/components/ui/picker-chip";
import { TypeIcon } from "@/components/ui/type-icon";

/* Todos los controles de la barra de filtros miden 40 px de alto para quedar alineados. */
const CHIP_IDLE = "text-ink hover:bg-line/60";
const SEGMENT_BASE =
  "inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-control px-3.5 text-sm font-medium transition-colors duration-150";
const SEGMENT_IDLE = "text-muted hover:text-ink";
const SEGMENT_SELECTED =
  "bg-surface font-semibold text-ink shadow-[0_1px_3px_rgb(15_31_51/0.18)] ring-1 ring-line-strong";

const TYPE_ICON_COLOR: Record<ListingType, string> = {
  regalo: "text-regalo",
  trueque: "text-trueque",
  prestamo: "text-prestamo",
};
const TYPE_ICON_BG: Record<ListingType, string> = {
  regalo: "bg-regalo-soft",
  trueque: "bg-trueque-soft",
  prestamo: "bg-prestamo-soft",
};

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
  variant,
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
   * tipo a todo el ancho y franja de categorías. `compact`: en el teléfono, buscador y una fila sin scroll
   * con el estado, el tipo y la categoría en paneles inferiores.
   */
  variant: "panel" | "compact";
  className?: string;
}) {
  const search = <SearchField id={`${idPrefix}-buscar`} query={query} onQueryChange={onQueryChange} />;

  if (variant === "panel") {
    return (
      <div className={cn("space-y-2", className)}>
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">{search}</div>
          {onRegionClick ? <RegionChip regionName={regionName} onClick={onRegionClick} /> : null}
        </div>
        <TypeSegment type={type} onTypeChange={onTypeChange} />
        {/* La franja lleva 8 px de margen interno para el foco; los márgenes negativos lo compensan y la alinean con el buscador. */}
        <ScrollStrip label="Categoría" className="-mx-2 -mt-2 -mb-2">
          <CategoryChips category={category} onCategoryChange={onCategoryChange} />
        </ScrollStrip>
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", className)}>
      {search}
      <div className="flex items-center gap-2">
        {onRegionClick ? (
          <RegionChip regionName={regionName} onClick={onRegionClick} className="min-w-0 flex-1" />
        ) : null}
        <TypeSelect type={type} onTypeChange={onTypeChange} />
        <CategorySelect category={category} onCategoryChange={onCategoryChange} />
      </div>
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
  label,
  className,
  children,
}: {
  label: string;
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
        className="h-10 w-full rounded-control bg-surface pr-4 pl-11 text-base font-medium ring-1 ring-line-strong placeholder:font-medium placeholder:text-muted"
      />
    </div>
  );
}

function RegionChip({
  regionName,
  onClick,
  className,
}: {
  regionName?: string | null;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={regionName ? `Estado: ${regionName}. Cambiar estado` : "Elegir estado"}
      className={cn(CHIP_BASE, CHIP_SURFACE, "gap-1.5 [&>svg]:shrink-0", className)}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-primary" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
      <span className="min-w-0 flex-1 truncate text-left">{regionName ?? "Elegir estado"}</span>
      <ChevronDownIcon />
    </button>
  );
}

const TYPE_OPTIONS: SheetOption<TypeValue>[] = [
  {
    value: "todos",
    label: "Todos",
    description: "Regalos, trueques y préstamos.",
    icon: (
      <OptionIcon className="bg-paper text-muted">
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z" />
        </svg>
      </OptionIcon>
    ),
  },
  ...LISTING_TYPES.map((item) => ({
    value: item,
    label: LISTING_TYPE_LABEL[item],
    description: LISTING_TYPE_DESCRIPTION[item],
    icon: (
      <OptionIcon className={cn(TYPE_ICON_BG[item], TYPE_ICON_COLOR[item])}>
        <TypeIcon type={item} className="h-5 w-5" />
      </OptionIcon>
    ),
  })),
];

function OptionIcon({ className, children }: { className: string; children: ReactNode }) {
  return <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", className)}>{children}</span>;
}

function TypeSelect({ type, onTypeChange }: { type: TypeValue; onTypeChange: (value: TypeValue) => void }) {
  return (
    <PickerChip
      label="Tipo"
      title="¿Qué buscas?"
      value={type}
      options={TYPE_OPTIONS}
      onChange={onTypeChange}
      active={type !== "todos"}
    >
      {type === "todos" ? null : <TypeIcon type={type} className={cn("h-4 w-4 shrink-0", TYPE_ICON_COLOR[type])} />}
      {type === "todos" ? "Todos" : LISTING_TYPE_LABEL[type]}
      <ChevronDownIcon />
    </PickerChip>
  );
}

const CATEGORY_OPTIONS: SheetOption<CategoryValue>[] = [
  { value: "todas", label: "Todas las categorías" },
  ...CATEGORIES.map((item) => ({ value: item, label: CATEGORY_LABEL[item] })),
];

/** Solo el icono, relleno si hay una categoría elegida: así cabe el nombre del estado. El de la categoría va en la hoja. */
function CategorySelect({
  category,
  onCategoryChange,
}: {
  category: CategoryValue;
  onCategoryChange: (value: CategoryValue) => void;
}) {
  const active = category !== "todas";
  return (
    <PickerChip
      label="Categoría"
      title="Categoría"
      value={category}
      options={CATEGORY_OPTIONS}
      onChange={onCategoryChange}
      active={active}
      className="w-10 justify-center px-0!"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 5h16l-6.2 7.4V19l-3.6-2v-4.6L4 5Z" />
      </svg>
    </PickerChip>
  );
}

/** Ocupa todo el ancho y reparte los segmentos por igual. */
function TypeSegment({
  type,
  onTypeChange,
}: {
  type: TypeValue;
  onTypeChange: (value: TypeValue) => void;
}) {
  const types: TypeValue[] = ["todos", ...LISTING_TYPES];

  return (
    <div
      role="group"
      aria-label="Tipo"
      className="flex h-10 w-full shrink-0 items-center gap-0.5 rounded-control bg-line p-1"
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
              "min-w-0 flex-1 justify-center gap-1 px-1 [&>svg]:shrink-0",
              selected ? SEGMENT_SELECTED : SEGMENT_IDLE,
            )}
          >
            {item === "todos" ? null : <TypeIcon type={item} className={cn("h-4 w-4", TYPE_ICON_COLOR[item])} />}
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
