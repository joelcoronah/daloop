import { cn } from "@/lib/cn";

/**
 * Indicador de carga de 16 px para botones. Es decorativo: el texto del botón
 * (en gerundio) y `aria-busy` ya anuncian la carga, así que va oculto a lectores de pantalla.
 * Con prefers-reduced-motion queda quieto.
 */
export function Spinner({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4 shrink-0 animate-spin motion-reduce:animate-none", className)}
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
