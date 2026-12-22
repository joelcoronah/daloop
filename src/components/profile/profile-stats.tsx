import { StarIcon } from "@/components/ui/star-rating";
import { formatMonthYear, formatReputation } from "@/lib/format";
import type { PublicUser } from "@/lib/types";

/** Lo que ayuda a confiar en alguien. Nunca incluye teléfono ni correo. */
export function ProfileStats({ user }: { user: PublicUser }) {
  return (
    <dl className="frame grid grid-cols-3 divide-x divide-line py-3 text-center">
      <div className="px-2">
        <dt className="text-xs font-medium text-muted">Reputación</dt>
        <dd className="mt-1 flex min-h-6 items-center justify-center gap-1 font-semibold tabular-nums">
          {user.reputation > 0 ? (
            <>
              <StarIcon filled className="h-4 w-4" />
              {formatReputation(user.reputation)}
            </>
          ) : (
            <span className="text-sm font-medium">Sin calificar</span>
          )}
        </dd>
      </div>
      <div className="px-2">
        <dt className="text-xs font-medium text-muted">Entregas</dt>
        <dd className="mt-1 min-h-6 font-semibold tabular-nums">{user.completedDeliveries}</dd>
      </div>
      <div className="px-2">
        <dt className="text-xs font-medium text-muted">Se unió</dt>
        <dd className="mt-1 min-h-6 font-semibold">{formatMonthYear(user.registeredAt)}</dd>
      </div>
    </dl>
  );
}
