import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/cn";
import Link from "next/link";
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "quiet" | "danger" | "accent";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-strong",
  secondary: "bg-surface text-ink ring-1 ring-line hover:bg-primary-soft",
  ghost: "bg-transparent text-primary hover:bg-primary-soft",
  quiet: "bg-transparent text-muted hover:bg-primary-soft",
  danger: "bg-danger text-on-primary hover:brightness-95",
  accent: "bg-primary text-on-primary hover:bg-primary-strong",
};

/** Evita el doble envío sin usar `disabled`, que aplica los estilos de deshabilitado y quita el foco. */
function preventWhileLoading(event: MouseEvent<HTMLButtonElement>) {
  event.preventDefault();
}

const base =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-control px-5 text-base font-medium transition duration-150 disabled:cursor-not-allowed disabled:bg-line disabled:text-muted disabled:ring-0 aria-busy:cursor-progress";

export function buttonClass(variant: Variant = "primary", className?: string): string {
  return cn(base, variants[variant], className);
}

export function Button({
  variant = "primary",
  className,
  type = "button",
  loading = false,
  disabled,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; loading?: boolean }) {
  return (
    <button
      type={type}
      className={buttonClass(variant, className)}
      {...props}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || props["aria-busy"]}
      onClick={loading ? preventWhileLoading : props.onClick}
    >
      {loading ? <Spinner /> : null}
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}
