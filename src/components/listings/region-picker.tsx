"use client";

import { cn } from "@/lib/cn";
import { normalizeText } from "@/lib/text";
import { VENEZUELA_STATES, type VenezuelaState } from "@/lib/venezuela-states";
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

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
  const [activeIndex, setActiveIndex] = useState(-1);
  const titleId = useId();
  const searchId = useId();
  const listId = useId();
  const optionPrefix = useId();

  function optionId(slug: string) {
    return `${optionPrefix}-${slug}`;
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      setSearch("");
      setActiveIndex(-1);
      searchRef.current?.focus();
      requestAnimationFrame(() => {
        dialog.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "center" });
      });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Next oculta la pantalla en vez de desmontarla: un modal abierto volvería sin fondo ni foco atrapado.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  const matches = useMemo(() => {
    const needle = normalizeText(search);
    if (!needle) return VENEZUELA_STATES;
    return VENEZUELA_STATES.filter((state) => normalizeText(state.name).includes(needle));
  }, [search]);

  const activeState = activeIndex >= 0 && activeIndex < matches.length ? matches[activeIndex] : null;

  function updateSearch(value: string) {
    setSearch(value);
    setActiveIndex(value.trim() ? 0 : -1);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (matches.length === 0) return;
      setActiveIndex((current) => {
        const selectedIdx = matches.findIndex((state) => state.slug === selectedSlug);
        const base = current < 0 ? (selectedIdx >= 0 ? selectedIdx : 0) : current;
        const next = (base + 1) % matches.length;
        requestAnimationFrame(() => {
          document.getElementById(optionId(matches[next].slug))?.scrollIntoView({ block: "nearest" });
        });
        return next;
      });
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (matches.length === 0) return;
      setActiveIndex((current) => {
        const next =
          current < 0 ? matches.length - 1 : (current - 1 + matches.length) % matches.length;
        requestAnimationFrame(() => {
          document.getElementById(optionId(matches[next].slug))?.scrollIntoView({ block: "nearest" });
        });
        return next;
      });
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      if (activeState) {
        onSelect(activeState);
        return;
      }
      if (matches.length === 1) {
        onSelect(matches[0]);
      }
      return;
    }

    if (event.key === "Escape" && search) {
      event.preventDefault();
      setSearch("");
      setActiveIndex(-1);
    }
  }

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
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md max-sm:mt-3 max-sm:mb-auto rounded-card bg-paper p-0 text-ink shadow-pop ring-1 ring-line backdrop:bg-ink/50"
    >
      <div className="flex max-h-[calc(100dvh-2rem)] flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id={titleId} className="font-display text-xl font-semibold tracking-tight">
              ¿En qué estado buscas?
            </h2>
            <p className="mt-1 text-sm font-medium text-muted">Elige tu estado para ver el mapa de esa zona.</p>
          </div>
          {required ? null : (
            <button
              type="button"
              aria-label="Cerrar"
              onClick={onClose}
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-control text-ink hover:bg-primary-soft"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          )}
        </div>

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
          <label htmlFor={searchId} className="sr-only">
            Buscar estado
          </label>
          <input
            ref={searchRef}
            id={searchId}
            type="text"
            role="combobox"
            aria-expanded={matches.length > 0}
            aria-controls={matches.length > 0 ? listId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={activeState ? optionId(activeState.slug) : undefined}
            value={search}
            onChange={(event) => updateSearch(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Escribe un estado"
            autoComplete="off"
            className="h-11 w-full rounded-control bg-surface pr-4 pl-11 text-base ring-1 ring-line-strong placeholder:text-muted"
          />
        </div>

        <p role="status" className="sr-only">
          {matches.length === 0 ? "Sin resultados" : `${matches.length} estados`}
        </p>

        {matches.length === 0 ? (
          <p className="px-2 py-6 text-center text-sm font-medium text-muted">
            No encontramos ese estado. Revisa cómo lo escribiste.
          </p>
        ) : (
          <ul
            id={listId}
            role="listbox"
            aria-label="Estados"
            className="max-h-72 min-h-0 flex-1 overflow-y-auto rounded-card bg-surface p-1 ring-1 ring-line max-sm:max-h-[45dvh]"
          >
            {matches.map((state, index) => {
              const selected = state.slug === selectedSlug;
              const active = index === activeIndex;
              return (
                <li
                  key={state.slug}
                  id={optionId(state.slug)}
                  role="option"
                  aria-selected={selected}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => onSelect(state)}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-[0.625rem] px-3 text-[0.9375rem]",
                    active ? "bg-primary-soft ring-2 ring-primary ring-inset" : "hover:bg-paper",
                    selected ? "font-semibold" : "font-medium",
                  )}
                >
                  <HighlightedName name={state.name} needle={search} />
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
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </dialog>
  );
}

function HighlightedName({ name, needle }: { name: string; needle: string }) {
  const normalizedNeedle = normalizeText(needle);
  if (!normalizedNeedle) return <>{name}</>;

  const normalizedName = normalizeText(name);
  const start = normalizedName.indexOf(normalizedNeedle);
  if (start < 0) return <>{name}</>;

  // Map normalized index back onto the original string by walking grapheme-ish chars.
  let normPos = 0;
  let startIndex = 0;
  let endIndex = name.length;
  for (let i = 0; i < name.length; i++) {
    const char = name[i];
    const normalizedChar = normalizeText(char);
    if (!normalizedChar) continue;
    if (normPos === start) startIndex = i;
    normPos += normalizedChar.length;
    if (normPos === start + normalizedNeedle.length) {
      endIndex = i + 1;
      break;
    }
  }

  return (
    <span>
      {name.slice(0, startIndex)}
      <span className="font-semibold text-primary-strong">{name.slice(startIndex, endIndex)}</span>
      {name.slice(endIndex)}
    </span>
  );
}
