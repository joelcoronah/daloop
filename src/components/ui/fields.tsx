import { cn } from "@/lib/cn";
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

const control =
  "w-full rounded-xl bg-surface px-4 text-base ring-1 ring-line-strong placeholder:text-muted focus:ring-2 focus:ring-primary focus:outline-none aria-invalid:ring-danger";

function FieldShell({
  id,
  label,
  hint,
  error,
  counter,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  counter?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        {counter ? (
          <span className="text-xs text-muted tabular-nums" aria-hidden="true">
            {counter}
          </span>
        ) : null}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, hint?: string, error?: string): string | undefined {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

/** Campo de texto con etiqueta, ayuda y error asociados para lectores de pantalla. */
export function TextField({
  id,
  label,
  hint,
  error,
  counter,
  className,
  ...input
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  counter?: string;
} & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} counter={counter}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "mt-1.5 h-11", className)}
        {...input}
      />
    </FieldShell>
  );
}

export function TextAreaField({
  id,
  label,
  hint,
  error,
  counter,
  className,
  ...textarea
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  counter?: string;
} & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} counter={counter}>
      <textarea
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "mt-1.5 block min-h-32 resize-y py-3 leading-relaxed", className)}
        {...textarea}
      />
    </FieldShell>
  );
}
