import type { ListingType } from "@/lib/types";

/** Trazos de 24×24 por tipo. Se usan en JSX y como string para los pines de Leaflet. */
const TYPE_ICON_PATHS: Record<ListingType, readonly string[]> = {
  // Regalo: caja con lazo
  regalo: [
    "M4 11h16v9H4z",
    "M3 7.5h18V11H3z",
    "M12 7.5V20",
    "M12 7.5C10.5 4 7 4 7 6s3 1.5 5 1.5c2 0 5 .5 5-1.5s-3.5-2-5 1.5",
  ],
  // Trueque: dos flechas que se cruzan
  trueque: ["M7 4 3.5 7.5 7 11", "M3.5 7.5H17", "m17 13 3.5 3.5L17 20", "M20.5 16.5H7"],
  // Préstamo: reloj con flecha de vuelta
  prestamo: ["M4.5 12a7.5 7.5 0 1 0 2.2-5.3", "M4 3.5v4h4", "M12 8v4.2l2.8 1.8"],
};

const STROKE_WIDTH = 2.2;

export function typeIconSvg(type: ListingType): string {
  const paths = TYPE_ICON_PATHS[type].map((d) => `<path d="${d}"/>`).join("");
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${STROKE_WIDTH}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

export function TypeIcon({ type, className }: { type: ListingType; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE_WIDTH}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {TYPE_ICON_PATHS[type].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
