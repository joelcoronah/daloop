"use client";

import { cn } from "@/lib/cn";
import { useEffect, useId, useLayoutEffect, useRef, type ReactNode } from "react";

export type SheetOption<T extends string> = {
  value: T;
  label: string;
  description?: string;
  icon?: ReactNode;
};

/**
 * Panel para elegir una sola opción: sube desde abajo en el teléfono y se centra en escritorio. Tocar una fila la aplica y cierra.
 * Usa <dialog> nativo con showModal: atrapa el foco, cierra con Escape y lo devuelve al botón que lo abrió.
 */
export function OptionSheet<T extends string>({
  open,
  title,
  options,
  value,
  onSelect,
  onClose,
}: {
  open: boolean;
  title: string;
  options: SheetOption<T>[];
  value: T;
  onSelect: (value: T) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Next oculta la pantalla en vez de desmontarla: un modal abierto volvería sin fondo ni foco atrapado.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  // Al girar una tableta, los filtros del teléfono se ocultan: sin esto quedaría un modal invisible bloqueando la página.
  useEffect(() => {
    if (!open) return;
    function closeIfHidden() {
      if (dialogRef.current?.getClientRects().length === 0) onClose();
    }
    window.addEventListener("resize", closeIfHidden);
    return () => window.removeEventListener("resize", closeIfHidden);
  }, [open, onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => {
        if (open) onClose();
      }}
      onClick={(event) => {
        // El contenido cubre todo el panel: un clic en el propio <dialog> es un clic en el fondo.
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        // Escape cierra solo el panel: Explorar también lo escucha para soltar el pin elegido.
        if (event.key === "Escape") event.stopPropagation();
      }}
      className="mx-0 mt-auto mb-0 max-h-[85dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-[1.75rem] bg-surface p-0 text-ink shadow-pop ring-1 ring-line transition-transform duration-200 ease-out backdrop:bg-ink/50 starting:open:translate-y-full md:m-auto md:max-w-md md:rounded-card"
    >
      <div className="px-3 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-surface pt-3 pb-1 pl-3">
          <h2 id={titleId} className="font-display text-lg font-semibold">
            {title}
          </h2>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={onClose}
            className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-control text-muted hover:bg-primary-soft"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <ul className="space-y-0.5">
          {options.map((option) => {
            const selected = option.value === value;
            return (
              <li key={option.value}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    onSelect(option.value);
                    onClose();
                  }}
                  className={cn(
                    "flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-card px-3 py-2 text-left transition-colors duration-150 focus-visible:-outline-offset-2",
                    selected ? "bg-primary-soft" : "hover:bg-paper active:bg-paper",
                  )}
                >
                  {option.icon}
                  <span className="min-w-0 flex-1">
                    <span className={cn("block", selected ? "font-semibold" : "font-medium")}>{option.label}</span>
                    {option.description ? (
                      <span className="block text-sm text-muted">{option.description}</span>
                    ) : null}
                  </span>
                  {selected ? (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 shrink-0 text-primary"
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </dialog>
  );
}
