import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/cn";
import Link from "next/link";
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "accent";

/* Contorno de tinta de 2 px + sombra dura que se aplasta al presionar. */
const outlined =
  "shadow-[0_0_0_2px_var(--color-ink),0_3px_0_var(--color-ink)] active:translate-y-[2px] active:shadow-[0_0_0_2px_var(--color-ink),0_1px_0_var(--color-ink)]";

const variants: Record<Variant, string> = {
  primary: cn("bg-primary text-white hover:bg-primary-strong active:bg-primary-strong", outlined),
  secondary: cn("bg-surface text-ink hover:bg-primary-soft", outlined),
  ghost: "bg-transparent text-primary hover:bg-primary-soft active:translate-y-px",
  danger: "bg-danger text-white hover:brightness-95 active:translate-y-px",
  accent: cn("bg-accent text-ink hover:brightness-95", outlined),
};

/** Evita el doble envío sin usar `disabled`, que aplica los estilos de deshabilitado y quita el foco. */
function preventWhileLoading(event: MouseEvent<HTMLButtonElement>) {
  event.preventDefault();
}

const base =
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-base font-extrabold transition duration-150 disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-line disabled:text-muted disabled:shadow-none aria-busy:cursor-progress";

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
