"use client";

import { OptionSheet, type SheetOption } from "@/components/ui/option-sheet";
import { cn } from "@/lib/cn";
import { useCallback, useLayoutEffect, useState, type ReactNode } from "react";

export const CHIP_BASE =
  "inline-flex h-10 shrink-0 cursor-pointer items-center rounded-full px-3.5 text-sm font-medium transition-colors duration-150";
export const CHIP_SELECTED = "bg-primary-soft font-semibold text-primary-strong ring-1 ring-primary";
export const CHIP_SURFACE = "bg-surface text-ink shadow-soft hover:bg-paper";

export function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** Chip que abre un panel con las opciones. */
export function PickerChip<T extends string>({
  label,
  title,
  value,
  options,
  onChange,
  active,
  className,
  children,
}: {
  /** Nombre del filtro para lectores de pantalla. */
  label: string;
  title: string;
  value: T;
  options: SheetOption<T>[];
  onChange: (value: T) => void;
  /** Hay un filtro puesto. */
  active: boolean;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const current = options.find((option) => option.value === value)?.label ?? "";

  // Next conserva la pantalla al navegar: sin esto, al volver el panel aparecería abierto.
  useLayoutEffect(() => close, [close]);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`${label}: ${current}`}
        onClick={() => setOpen(true)}
        className={cn(CHIP_BASE, "gap-1.5", active ? CHIP_SELECTED : CHIP_SURFACE, className)}
      >
        {children}
      </button>
      <OptionSheet open={open} title={title} options={options} value={value} onSelect={onChange} onClose={close} />
    </>
  );
}
