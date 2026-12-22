"use client";

import { Button } from "@/components/ui/button";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";
import { StarIcon } from "@/components/ui/star-rating";
import { errorMessage, getReceivedRatings } from "@/lib/api";
import { cn } from "@/lib/cn";
import { formatShortDate } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";
import type { ReceivedRating } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useId, useState } from "react";

const COLLAPSED = 3;

export function ReceivedRatings({ userId, emptyText }: { userId: string; emptyText: string }) {
  const listId = useId();
  const [expanded, setExpanded] = useState(false);
  const ratings = useQuery({
    queryKey: queryKeys.receivedRatings(userId),
    queryFn: () => getReceivedRatings(userId),
  });
  const all = ratings.data ?? [];
  const visible = expanded ? all : all.slice(0, COLLAPSED);

  return (
    <section className="mt-8">
      <h2 className="font-display text-lg font-semibold">
        Calificaciones
        {all.length > 0 ? <span className="font-medium text-muted tabular-nums"> {all.length}</span> : null}
      </h2>
      <div className="mt-3">
        {ratings.isPending ? (
          <div role="status">
            <span className="sr-only">Cargando las calificaciones</span>
            <div className="skeleton h-32 rounded-card" />
          </div>
        ) : ratings.isError ? (
          <ErrorState description={errorMessage(ratings.error)} onRetry={() => void ratings.refetch()} />
        ) : all.length === 0 ? (
          <EmptyState title="Todavía sin calificaciones" description={emptyText} />
        ) : (
          <>
            <ul id={listId} className="frame divide-y divide-line">
              {visible.map((rating) => (
                <RatingItem key={rating.id} rating={rating} />
              ))}
            </ul>
            {all.length > COLLAPSED ? (
              <Button
                variant="ghost"
                className="mt-2"
                aria-expanded={expanded}
                aria-controls={listId}
                onClick={() => setExpanded((current) => !current)}
              >
                {expanded ? "Ver menos" : `Ver las ${all.length}`}
              </Button>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}

function RatingItem({ rating }: { rating: ReceivedRating }) {
  return (
    <li className="px-4 py-3">
      <div className="flex items-center justify-between gap-3">
        {rating.author ? (
          <Link
            href={`/perfil/${rating.author.id}`}
            className="-my-2.5 inline-flex min-h-11 min-w-0 items-center font-semibold hover:underline"
          >
            <span className="truncate">{rating.author.name}</span>
          </Link>
        ) : (
          <span className="font-semibold">Alguien que ya no está</span>
        )}
        <span className="shrink-0 text-sm text-muted">{formatShortDate(rating.createdAt)}</span>
      </div>
      <p className="mt-1 flex gap-0.5">
        <span className="sr-only">
          {rating.stars} de 5 estrellas
        </span>
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon
            key={star}
            filled={star <= rating.stars}
            className={cn("h-4 w-4", star > rating.stars && "text-line-strong")}
          />
        ))}
      </p>
      {rating.comment ? <p className="mt-1.5 text-sm break-words">{rating.comment}</p> : null}
    </li>
  );
}
