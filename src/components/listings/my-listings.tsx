"use client";

import { SignInRequired } from "@/components/auth/sign-in-required";
import { useCurrentUser } from "@/components/auth/use-current-user";
import { Avatar } from "@/components/ui/avatar";
import { ListingTypeBadge, StatusBadge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";
import { TextAreaField } from "@/components/ui/fields";
import { StarRatingInput } from "@/components/ui/star-rating";
import {
  createRating,
  errorMessage,
  getListingContacts,
  getMyListings,
  updateListing,
} from "@/lib/api";
import { cn } from "@/lib/cn";
import { LISTING_STATUSES, PLACEHOLDER_PHOTO } from "@/lib/constants";
import { formatShortDate } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";
import type { Listing, ListingContact, ListingStatus } from "@/lib/types";
import { useMutation, useQuery, useQueryClient, type QueryClient } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

type Filter = ListingStatus | "todas";

const FILTER_LABEL: Record<ListingStatus, string> = {
  disponible: "Disponibles",
  reservada: "Reservadas",
  completada: "Completadas",
  cerrada: "Cerradas",
};

const EMPTY_FILTER_TITLE: Record<ListingStatus, string> = {
  disponible: "Nada disponible ahora",
  reservada: "Nada reservado",
  completada: "Todavía no hay entregas",
  cerrada: "No cerraste ninguna",
};

const EMPTY_FILTER_COPY: Record<ListingStatus, string> = {
  disponible: "No tienes publicaciones disponibles ahora mismo.",
  reservada: "Cuando acuerdes una entrega por el chat, márcala como reservada.",
  completada: "Aquí aparecen las entregas que ya se hicieron.",
  cerrada: "Aquí aparecen las publicaciones que cerraste sin entregar.",
};

/** Todo lo que puede cambiar al tocar una publicación propia. */
function invalidateAfterChange(queryClient: QueryClient, listingId: string) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: ["my-listings"] }),
    queryClient.invalidateQueries({ queryKey: ["listings"] }),
    queryClient.invalidateQueries({ queryKey: queryKeys.listing(listingId) }),
    queryClient.invalidateQueries({ queryKey: queryKeys.listingContacts(listingId) }),
    queryClient.invalidateQueries({ queryKey: queryKeys.currentUser() }),
    queryClient.invalidateQueries({ queryKey: ["user"] }),
    queryClient.invalidateQueries({ queryKey: ["ranking"] }),
  ]);
}

export function MyListings() {
  const user = useCurrentUser();

  if (user.isPending) return <MyListingsSkeleton />;

  if (user.isError) {
    return (
      <div className="mx-auto w-full max-w-lg px-4 py-8">
        <ErrorState description={errorMessage(user.error)} onRetry={() => void user.refetch()} />
      </div>
    );
  }

  if (!user.data) {
    return (
      <SignInRequired
        title="Entra para ver tus publicaciones"
        description="Desde aquí marcas lo que ofreciste como reservado o entregado, y calificas a la otra persona."
        returnTo="/mis-publicaciones"
      />
    );
  }

  return <MyListingsBody />;
}

function MyListingsSkeleton() {
  return (
    <div role="status" className="mx-auto w-full max-w-2xl px-4 py-6 md:py-10">
      <span className="sr-only">Cargando tus publicaciones</span>
      <div className="skeleton h-9 w-64 rounded-control" />
      <div className="mt-6 flex gap-2">
        {[0, 1, 2].map((item) => (
          <div key={item} className="skeleton h-10 w-28 rounded-control" />
        ))}
      </div>
      <div className="mt-5 space-y-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="skeleton h-36 rounded-card" />
        ))}
      </div>
    </div>
  );
}

function MyListingsBody() {
  const [filter, setFilter] = useState<Filter>("todas");
  const listings = useQuery({
    queryKey: queryKeys.myListings(),
    queryFn: () => getMyListings(),
  });

  if (listings.isPending) return <MyListingsSkeleton />;

  if (listings.isError) {
    return (
      <div className="mx-auto w-full max-w-lg px-4 py-8">
        <ErrorState
          description={errorMessage(listings.error)}
          onRetry={() => void listings.refetch()}
        />
      </div>
    );
  }

  const all = listings.data;
  const counts = Object.fromEntries(
    LISTING_STATUSES.map((status) => [status, all.filter((item) => item.status === status).length]),
  ) as Record<ListingStatus, number>;
  const visible = filter === "todas" ? all : all.filter((item) => item.status === filter);
  const active = counts.disponible + counts.reservada;

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6 md:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[1.75rem] leading-[1.1] font-semibold md:text-4xl">
            Mis publicaciones
          </h1>
          <p className="mt-2 text-muted">
            {all.length === 0
              ? "Lo que ofrezcas aparece aquí."
              : `${active} ${active === 1 ? "activa" : "activas"} de ${all.length}.`}
          </p>
        </div>
      </div>

      {all.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="Todavía no publicaste nada"
            description="Regala, presta o cambia algo que ya no uses. Toma un minuto."
            action={
              <ButtonLink href="/publicar" variant="secondary">
                Publicar algo
              </ButtonLink>
            }
          />
        </div>
      ) : (
        <>
          <div
            role="group"
            aria-label="Filtrar por estado"
            className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]"
          >
            <FilterChip active={filter === "todas"} onClick={() => setFilter("todas")} label="Todas" count={all.length} />
            {LISTING_STATUSES.map((status) => (
              <FilterChip
                key={status}
                active={filter === status}
                onClick={() => setFilter(status)}
                label={FILTER_LABEL[status]}
                count={counts[status]}
              />
            ))}
          </div>

          {visible.length === 0 && filter !== "todas" ? (
            <div className="mt-5">
              <EmptyState title={EMPTY_FILTER_TITLE[filter]} description={EMPTY_FILTER_COPY[filter]} />
            </div>
          ) : (
            <ul className="mt-5 space-y-3">
              {visible.map((listing) => (
                <li key={listing.id}>
                  <MyListingCard listing={listing} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-control px-4 text-sm font-medium transition-colors duration-150",
        active ? "chip-on" : "bg-surface ring-1 ring-line hover:bg-primary-soft",
      )}
    >
      {label}
      <span className={cn("tabular-nums", active ? "text-on-primary" : "text-muted")}>{count}</span>
    </button>
  );
}

type Mode = "idle" | "confirm-close" | "complete" | "rate";

function MyListingCard({ listing }: { listing: Listing }) {
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<Mode>("idle");
  const contacts = useQuery({
    queryKey: queryKeys.listingContacts(listing.id),
    queryFn: () => getListingContacts(listing.id),
    enabled: listing.status === "completada",
  });

  const changeStatus = useMutation({
    mutationFn: (status: ListingStatus) => updateListing(listing.id, { status }),
    onSuccess: async () => {
      setMode("idle");
      await invalidateAfterChange(queryClient, listing.id);
    },
  });

  const pendingStatus = changeStatus.isPending ? changeStatus.variables : null;
  // Una calificación por entrega: si ya calificaste a alguien por esta publicación, no se ofrece otra.
  const canRate =
    listing.status === "completada" &&
    !!contacts.data?.length &&
    !contacts.data.some((contact) => contact.rated);
  const photo = listing.photos[0] ?? PLACEHOLDER_PHOTO;

  return (
    <article className="frame overflow-hidden">
      <Link
        href={`/publicaciones/${listing.id}`}
        className="flex gap-3 p-3 transition-colors duration-150 hover:bg-accent-soft"
      >
        <span className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-line sm:size-24">
          <Image
            src={photo}
            alt=""
            fill
            sizes="96px"
            className={cn("object-cover", listing.status === "cerrada" && "grayscale")}
          />
        </span>
        <span className="min-w-0 flex-1 py-0.5">
          <span className="line-clamp-2 text-[1.0625rem] leading-snug font-semibold">{listing.title}</span>
          <span className="mt-1.5 flex flex-wrap items-center gap-2">
            <ListingTypeBadge type={listing.type} />
            <StatusBadge status={listing.status} />
          </span>
          <span className="mt-1.5 block truncate text-sm text-muted">
            {listing.zone}. Publicada el {formatShortDate(listing.publishedAt)}
          </span>
        </span>
      </Link>

      {mode === "complete" || mode === "rate" ? (
        <CompletePanel
          listing={listing}
          completing={listing.status !== "completada"}
          onDone={() => setMode("idle")}
        />
      ) : mode === "confirm-close" ? (
        <div className="border-t border-line px-3 py-3">
          <p className="text-sm font-medium">¿Cerrar esta publicación?</p>
          <p className="mt-0.5 text-sm text-muted">Ya no aparecerá en el mapa ni en las búsquedas.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              variant="danger"
              loading={pendingStatus === "cerrada"}
              onClick={() => changeStatus.mutate("cerrada")}
            >
              {pendingStatus === "cerrada" ? "Cerrando…" : "Sí, cerrar"}
            </Button>
            <Button variant="ghost" onClick={() => setMode("idle")}>
              No, volver
            </Button>
          </div>
        </div>
      ) : (
        <Actions
          status={listing.status}
          pendingStatus={pendingStatus}
          busy={changeStatus.isPending}
          canRate={canRate}
          onStatus={(status) => changeStatus.mutate(status)}
          onComplete={() => setMode("complete")}
          onRate={() => setMode("rate")}
          onClose={() => setMode("confirm-close")}
        />
      )}

      {changeStatus.isError ? (
        <p role="alert" className="border-t border-line px-3 py-2 text-sm font-medium text-danger">
          {errorMessage(changeStatus.error)}
        </p>
      ) : null}
    </article>
  );
}

function Actions({
  status,
  pendingStatus,
  busy,
  canRate,
  onStatus,
  onComplete,
  onRate,
  onClose,
}: {
  status: ListingStatus;
  pendingStatus: ListingStatus | null | undefined;
  busy: boolean;
  canRate: boolean;
  onStatus: (status: ListingStatus) => void;
  onComplete: () => void;
  onRate: () => void;
  onClose: () => void;
}) {
  if (status === "cerrada") return null;
  if (status === "completada") {
    if (!canRate) return null;
    return (
      <div className="flex flex-wrap gap-2 border-t border-line px-3 py-2.5">
        <Button variant="secondary" onClick={onRate}>
          Calificar la entrega
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-1 gap-y-1.5 border-t border-line px-3 py-2.5">
      {/* El siguiente paso va primero y con borde; lo demás queda en gris. */}
      {status === "disponible" ? (
        <>
          <Button
            variant="secondary"
            className="w-full sm:w-auto"
            loading={pendingStatus === "reservada"}
            disabled={busy && pendingStatus !== "reservada"}
            onClick={() => onStatus("reservada")}
          >
            {pendingStatus === "reservada" ? "Reservando…" : "Marcar reservada"}
          </Button>
          <Button variant="quiet" disabled={busy} onClick={onComplete}>
            Marcar entregada
          </Button>
        </>
      ) : (
        <>
          <Button variant="secondary" className="w-full sm:w-auto" disabled={busy} onClick={onComplete}>
            Marcar entregada
          </Button>
          <Button
            variant="quiet"
            loading={pendingStatus === "disponible"}
            disabled={busy && pendingStatus !== "disponible"}
            onClick={() => onStatus("disponible")}
          >
            {pendingStatus === "disponible" ? "Guardando…" : "Volver a disponible"}
          </Button>
        </>
      )}
      <Button variant="quiet" className="ml-auto" disabled={busy} onClick={onClose}>
        Cerrar
      </Button>
    </div>
  );
}

function CompletePanel({
  listing,
  completing,
  onDone,
}: {
  listing: Listing;
  completing: boolean;
  onDone: () => void;
}) {
  const id = useId();
  const queryClient = useQueryClient();
  const contacts = useQuery({
    queryKey: queryKeys.listingContacts(listing.id),
    queryFn: () => getListingContacts(listing.id),
  });
  const [chosen, setChosen] = useState<string | null>(null);
  const [stars, setStars] = useState(0);
  const [comment, setComment] = useState("");
  const [triedSubmit, setTriedSubmit] = useState(false);

  // Una calificación por entrega: si ya hay una, no queda a quién calificar.
  const alreadyRated = (contacts.data ?? []).some((contact) => contact.rated);
  const pending: ListingContact[] = alreadyRated ? [] : (contacts.data ?? []);
  // Con una sola persona posible, queda elegida.
  const selected = chosen ?? (pending.length === 1 ? pending[0].user.id : null);

  const save = useMutation({
    mutationFn: async (withRating: boolean) => {
      if (completing) await updateListing(listing.id, { status: "completada" });
      if (withRating && selected) {
        await createRating({
          toUserId: selected,
          listingId: listing.id,
          stars,
          comment: comment.trim() || undefined,
        });
      }
    },
    onSettled: () => invalidateAfterChange(queryClient, listing.id),
    onSuccess: () => onDone(),
  });

  const personError = triedSubmit && !selected ? "Elige con quién hiciste la entrega." : undefined;
  const starsError = triedSubmit && stars === 0 ? "Elige de 1 a 5 estrellas." : undefined;

  function submitWithRating() {
    if (save.isPending) return;
    setTriedSubmit(true);
    if (!selected || stars === 0) return;
    save.mutate(true);
  }

  // Qué botón está guardando: true = con calificación, false = solo entregada, null = ninguno.
  const savingWithRating = save.isPending ? save.variables : null;

  if (contacts.isPending) {
    return (
      <div role="status" className="border-t border-line px-3 py-4">
        <span className="sr-only">Buscando con quién conversaste</span>
        <div className="skeleton h-5 w-2/3 rounded-control" />
        <div className="skeleton mt-3 h-11 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="border-t border-line bg-accent-soft px-3 py-4">
      <h3 className="text-base font-semibold">
        {completing ? "¿Ya se entregó?" : "Califica la entrega"}
      </h3>

      {contacts.isError ? (
        <div role="alert" className="mt-1">
          <p className="text-sm text-danger">{errorMessage(contacts.error)}</p>
          <Button variant="secondary" className="mt-2" onClick={() => void contacts.refetch()}>
            Reintentar
          </Button>
        </div>
      ) : pending.length === 0 ? (
        <p className="mt-1 text-sm text-muted">
          {completing
            ? "Nadie te escribió por el chat de esta publicación, así que no hay a quién calificar."
            : "Ya calificaste esta entrega."}
        </p>
      ) : (
        <div className="mt-3 space-y-4">
          <fieldset aria-describedby={personError ? `${id}-person-error` : undefined}>
            <legend className="text-sm font-medium">¿Con quién hiciste la entrega?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {pending.map((contact) => {
                const on = selected === contact.user.id;
                return (
                  <label
                    key={contact.user.id}
                    className={cn(
                      "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-control py-1 pr-4 pl-1 text-sm font-medium ring-1 transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
                      on ? "bg-primary-soft ring-primary" : "bg-surface ring-line hover:bg-primary-soft",
                    )}
                  >
                    <input
                      type="radio"
                      name={`${id}-person`}
                      checked={on}
                      onChange={() => setChosen(contact.user.id)}
                      className="sr-only"
                    />
                    <Avatar name={contact.user.name} size="sm" />
                    {contact.user.name}
                  </label>
                );
              })}
            </div>
            {personError ? (
              <p id={`${id}-person-error`} className="mt-1 text-sm font-medium text-danger">
                {personError}
              </p>
            ) : null}
          </fieldset>
          <StarRatingInput name={`${id}-stars`} value={stars} onChange={setStars} error={starsError} />
          <TextAreaField
            id={`${id}-comment`}
            label="Comentario (opcional)"
            placeholder="Cómo fue la entrega"
            hint="Se verá en su perfil junto a tu nombre."
            maxLength={280}
            className="min-h-20"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
          />
        </div>
      )}

      {save.isError ? (
        <p role="alert" className="mt-3 text-sm font-medium text-danger">
          {errorMessage(save.error)}
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        {pending.length > 0 ? (
          <Button variant="secondary" loading={savingWithRating === true} disabled={savingWithRating === false} onClick={submitWithRating}>
            {savingWithRating === true
              ? "Guardando…"
              : completing
                ? "Marcar entregada y calificar"
                : "Enviar calificación"}
          </Button>
        ) : null}
        {completing ? (
          <Button
            variant={pending.length > 0 ? "ghost" : "secondary"}
            loading={savingWithRating === false}
            disabled={savingWithRating === true}
            onClick={() => {
              if (!save.isPending) save.mutate(false);
            }}
          >
            {savingWithRating === false
              ? "Guardando…"
              : pending.length > 0
                ? "Solo marcar entregada"
                : "Marcar entregada"}
          </Button>
        ) : null}
        <Button variant="ghost" disabled={save.isPending} onClick={onDone}>
          Cancelar
        </Button>
      </div>
    </div>
  );
}
