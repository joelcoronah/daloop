"use client";

import { normalizeText } from "@/lib/text";
import { VENEZUELA_STATES, type VenezuelaState } from "@/lib/venezuela-states";
import { useEffect, useId, useMemo, useRef, useState } from "react";

/**
 * Selector de región (estado de Venezuela) antes del mapa.
 * Usa <dialog> nativo con showModal: atrapa el foco, cierra con Escape y lo devuelve al elemento anterior.
 * Si todavía no hay región elegida (`required`), no se puede cerrar sin elegir una.
 */
export function RegionPicker({
  open,
  required,
  selectedSlug,
  onSelect,
  onClose,
}: {
  open: boolean;
  required: boolean;
  selectedSlug: string | null;
  onSelect: (state: VenezuelaState) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const [search, setSearch] = useState("");
  const titleId = useId();
  const searchId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      setSearch("");
      searchRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const matches = useMemo(() => {
    const needle = normalizeText(search);
    if (!needle) return VENEZUELA_STATES;
    return VENEZUELA_STATES.filter((state) => normalizeText(state.name).includes(needle));
  }, [search]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        if (required) {
          event.preventDefault();
          return;
        }
        onClose();
      }}
      onClose={() => {
        if (open && !required) onClose();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md rounded-card bg-paper p-0 text-ink shadow-[0_0_0_2px_var(--color-ink),var(--shadow-pop)] backdrop:bg-ink/50"
    >
      <div className="flex max-h-[calc(100dvh-2rem)] flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id={titleId} className="font-display text-xl font-extrabold tracking-tight">
              ¿En qué estado buscas?
            </h2>
            <p className="mt-1 text-sm font-semibold text-muted">Elige tu estado para ver el mapa de esa zona.</p>
          </div>
          {required ? null : (
            <button
              type="button"
              aria-label="Cerrar"
              onClick={onClose}
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full text-ink hover:bg-primary-soft"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          )}
        </div>

        <div>
          <label htmlFor={searchId} className="sr-only">
            Buscar estado
          </label>
          <input
            ref={searchRef}
            id={searchId}
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar estado"
            autoComplete="off"
            className="h-11 w-full rounded-full bg-surface px-4 text-base font-semibold shadow-card ring-2 ring-ink placeholder:font-medium placeholder:text-muted"
          />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-1.5">
          {matches.length === 0 ? (
            <p role="status" className="px-2 py-6 text-center text-sm font-semibold text-muted">
              No encontramos ese estado. Revisa cómo lo escribiste.
            </p>
          ) : (
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {matches.map((state) => {
                const selected = state.slug === selectedSlug;
                return (
                  <li key={state.slug}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onSelect(state)}
                      className={
                        selected
                          ? "flex h-11 w-full cursor-pointer items-center rounded-full bg-primary px-4 text-left text-sm font-extrabold text-white ring-2 ring-ink"
                          : "flex h-11 w-full cursor-pointer items-center rounded-full bg-surface px-4 text-left text-sm font-extrabold text-ink ring-2 ring-ink hover:bg-primary-soft"
                      }
                    >
                      {state.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
}
