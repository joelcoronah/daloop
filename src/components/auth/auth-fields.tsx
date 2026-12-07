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
      <label htmlFor={id} className="text-sm font-extrabold">
        {label}
      </label>
      <input
        id={id}
        className="mt-1.5 h-12 w-full rounded-[0.9rem] bg-surface px-4 text-base font-semibold ring-2 ring-line-strong placeholder:font-medium placeholder:text-muted focus:ring-[3px] focus:ring-primary focus:outline-none"
        {...input}
      />
    </div>
  );
}
