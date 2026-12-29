"use client";

import { useCurrentUser } from "@/components/auth/use-current-user";
import { Avatar } from "@/components/ui/avatar";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";
import { ChevronDownIcon, PickerChip } from "@/components/ui/picker-chip";
import { StarIcon } from "@/components/ui/star-rating";
import { errorMessage, getCities, getRanking } from "@/lib/api";
import { cn } from "@/lib/cn";
import { REPUTATION_LINE } from "@/lib/constants";
import { formatReputation } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";

const ALL = "todas";

export function RankingScreen() {
  const user = useCurrentUser();
  // null = todavía no elegida: se usa la ciudad de la persona si existe en la lista.
  const [picked, setPicked] = useState<string | null>(null);
  const cities = useQuery({ queryKey: queryKeys.cities(), queryFn: getCities });

  const userCity = user.data?.city;
  const fallback = userCity && cities.data?.includes(userCity) ? userCity : ALL;
  const city = picked ?? (user.isPending ? null : fallback);

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6 md:py-10">
      <h1 className="font-display text-[1.75rem] leading-[1.1] font-semibold md:text-4xl">Ranking</h1>
      <p className="mt-2 max-w-prose text-muted">{REPUTATION_LINE}</p>

      <div className="mt-6">
        {cities.isPending || city === null ? (
          <div className="skeleton h-10 w-44 rounded-control" />
        ) : (
          <PickerChip
            label="Ciudad"
            title="¿De qué ciudad?"
            value={city}
            options={[
              { value: ALL, label: "Todas las ciudades" },
              ...(cities.data ?? []).map((option) => ({ value: option, label: option })),
            ]}
            onChange={setPicked}
            active={city !== ALL}
          >
            {city === ALL ? "Todas las ciudades" : city}
            <ChevronDownIcon />
          </PickerChip>
        )}
      </div>
      {cities.isError ? (
        <p className="mt-2 text-sm text-muted">No pudimos cargar las ciudades. Mostramos todas.</p>
      ) : null}

      <div className="mt-5">
        {city === null ? <RankingSkeleton /> : <RankingTable city={city} myId={user.data?.id} />}
      </div>
    </div>
  );
}

function RankingSkeleton() {
  return (
    <div role="status" className="frame divide-y divide-line">
      <span className="sr-only">Cargando el ranking</span>
      {[0, 1, 2, 3, 4].map((item) => (
        <div key={item} className="flex items-center gap-3 px-4 py-3.5">
          <div className="skeleton h-4 w-5 rounded-control" />
          <div className="skeleton h-11 w-11 rounded-control" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-4 w-2/5 rounded-control" />
            <div className="skeleton h-3.5 w-1/3 rounded-control" />
          </div>
        </div>
      ))}
    </div>
  );
}

function RankingTable({ city, myId }: { city: string; myId?: string }) {
  const ranking = useQuery({
    queryKey: queryKeys.ranking(city),
    queryFn: () => getRanking(city),
  });

  if (ranking.isPending) return <RankingSkeleton />;

  if (ranking.isError) {
    return <ErrorState description={errorMessage(ranking.error)} onRetry={() => void ranking.refetch()} />;
  }

  if (ranking.data.length === 0) {
    return (
      <EmptyState
        title="Todavía nadie entra al ranking aquí"
        description="Aparece quien completa entregas o recibe calificaciones en esta ciudad."
      />
    );
  }

  return (
    <ol className="frame divide-y divide-line overflow-hidden" aria-label={city === ALL ? "Ranking general" : `Ranking de ${city}`}>
      {ranking.data.map((entry) => {
        const mine = entry.user.id === myId;
        const deliveries = entry.user.completedDeliveries;
        return (
          <li key={entry.user.id}>
            <Link
              href={`/perfil/${entry.user.id}`}
              className={cn(
                "flex items-center gap-3 px-4 py-3 transition-colors duration-150 focus-visible:-outline-offset-2",
                mine ? "bg-primary-soft" : "hover:bg-accent-soft",
              )}
            >
              <span className="w-6 shrink-0 text-center text-sm font-semibold text-muted tabular-nums">
                <span className="sr-only">Puesto </span>
                {entry.position}
              </span>
              <Avatar name={entry.user.name} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="truncate font-semibold">{entry.user.name}</span>
                  {mine ? (
                    <span className="shrink-0 rounded-control bg-surface px-2 py-0.5 text-xs font-medium text-primary-strong ring-1 ring-line">
                      Tú
                    </span>
                  ) : null}
                </span>
                <span className="block text-sm break-words text-muted">
                  {entry.user.zone}
                  {city === ALL ? `, ${entry.user.city}` : ""}.{" "}
                  <span className="whitespace-nowrap">
                    {deliveries} {deliveries === 1 ? "entrega" : "entregas"}
                  </span>
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-1 text-base font-semibold tabular-nums">
                {entry.user.reputation > 0 ? (
                  <>
                    <StarIcon filled className="h-4 w-4 text-ink" />
                    {formatReputation(entry.user.reputation)}
                    <span className="sr-only"> de reputación</span>
                  </>
                ) : (
                  <span className="text-sm font-medium text-muted">Sin calificar</span>
                )}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
