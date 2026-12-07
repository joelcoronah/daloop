import { Button } from "@/components/ui/button";
import type { ReactNode } from "react";

function SearchOffIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.4-4.4M8.5 11h5" />
    </svg>
  );
}

function AlertIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5M12 16h.01" />
    </svg>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-card border-2 border-dashed border-line-strong bg-surface px-6 py-10 text-center">
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary-soft text-primary">
        <SearchOffIcon className="h-6 w-6" />
      </span>
      <h2 className="mt-3 font-display text-lg font-extrabold">{title}</h2>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function ErrorState({
  title = "No pudimos cargar esto",
  description,
  onRetry,
}: {
  title?: string;
  description: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-card bg-danger-soft px-6 py-8 text-center shadow-[0_0_0_2px_var(--color-ink)]"
    >
      <AlertIcon className="mx-auto h-6 w-6 text-danger" />
      <h2 className="mt-2 font-display text-lg font-extrabold text-danger">{title}</h2>
      <p className="mx-auto mt-2 max-w-sm text-sm text-ink">{description}</p>
      {onRetry ? (
        <Button variant="secondary" onClick={onRetry} className="mt-4">
          Reintentar
        </Button>
      ) : null}
    </div>
  );
}
