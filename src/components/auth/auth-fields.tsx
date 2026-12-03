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
      <label htmlFor={id} className="text-sm font-bold">
        {label}
      </label>
      <input
        id={id}
        className="mt-1 h-11 w-full rounded-xl bg-surface px-3 text-sm ring-1 ring-line"
        {...input}
      />
    </div>
  );
}
