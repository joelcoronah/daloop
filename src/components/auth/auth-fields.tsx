import type { InputHTMLAttributes } from "react";
import { useId } from "react";

export function safeReturn(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}

export function Field({
  label,
  ...input
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        className="mt-1.5 h-11 w-full rounded-xl bg-surface px-4 text-base font-medium ring-1 ring-line-strong placeholder:font-medium placeholder:text-muted focus:ring-2 focus:ring-primary focus:outline-none"
        {...input}
      />
    </div>
  );
}
