"use client";

import { useCurrentUser } from "@/components/auth/use-current-user";
import { ListingTypeBadge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";
import { TypeIcon } from "@/components/ui/type-icon";
import { errorMessage, getListingById, getOrCreateConversation, getUserById } from "@/lib/api";
import { CATEGORY_LABEL, PLACEHOLDER_PHOTO, STATUS_LABEL } from "@/lib/constants";
import { formatReputation, formatShortDate } from "@/lib/format";
import { queryKeys } from "@/lib/query-keys";
import type { Listing, ListingStatus } from "@/lib/types";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import dynamic from "next/dynamic";

const ListingMiniMap = dynamic(() => import("@/components/map/listing-mini-map"), {
  ssr: false,
  loading: () => <div className="skeleton h-44" />,
});

const STATUS_CLASS: Record<ListingStatus, string> = {
  disponible: "bg-primary-soft text-primary-strong before:bg-primary",
  reservada: "bg-accent-soft text-ink before:bg-accent",
  completada: "bg-paper text-muted ring-1 ring-line before:bg-muted",
  cerrada: "bg-paper text-muted ring-1 ring-line before:bg-muted",
};

export function ListingDetail({ id }: { id: string }) {
  const listing = useQuery({
    queryKey: queryKeys.listing(id),
    queryFn: () => getListingById(id),
  });

  if (listing.isPending) {
    return (
      <div role="status" className="mx-auto w-full max-w-5xl px-4 py-6">
        <span className="sr-only">Cargando la publicación</span>
        <div className="skeleton h-8 w-40 rounded-full" />
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <div className="skeleton aspect-[4/3] rounded-[1.5rem]" />
          <div className="space-y-3">
            <div className="skeleton h-7 w-4/5 rounded-full" />
            <div className="skeleton h-7 w-3/5 rounded-full" />
            <div className="skeleton mt-5 h-4 w-full rounded-full" />
            <div className="skeleton h-4 w-full rounded-full" />
            <div className="skeleton h-4 w-2/3 rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  if (listing.isError) {
    return (
      <div className="mx-auto w-full max-w-lg px-4 py-8">
        <ErrorState
          description={errorMessage(listing.error)}
          onRetry={() => {
            void listing.refetch();
          }}
        />
      </div>
    );
  }

  if (!listing.data) {
    return (
      <div className="mx-auto w-full max-w-lg px-4 py-8">
        <EmptyState
          title="No encontramos esta publicación"
          description="Puede que el enlace esté incompleto o que ya no exista."
          action={<ButtonLink href="/">Volver a explorar</ButtonLink>}
        />
      </div>
    );
  }

  return <ListingBody listing={listing.data} />;
}

function ListingBody({ listing }: { listing: Listing }) {
  const router = useRouter();
  const currentUser = useCurrentUser();
  const owner = useQuery({
    queryKey: queryKeys.user(listing.ownerId),
    queryFn: () => getUserById(listing.ownerId),
  });
  const interest = useMutation({
    mutationFn: () => getOrCreateConversation(listing.id),
    onSuccess: (conversation) => {
      router.push(`/mensajes/${conversation.id}`);
    },
  });

  const returnTo = `/publicaciones/${listing.id}`;
  const unavailable = listing.status === "cerrada" || listing.status === "completada";
  const mine = currentUser.data?.id === listing.ownerId;
  const zoneLabel = `${listing.zone}, ${listing.city}`;

  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-5 pb-36 md:px-8 md:py-8 md:pb-10">
      <Link href="/" className="inline-flex min-h-11 items-center gap-1.5 rounded-full text-sm font-extrabold text-primary">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-5 w-5"
        >
          <path d="M15 5l-7 7 7 7" />
        </svg>
        Volver a explorar
      </Link>

      <div className="mt-1 grid items-start gap-5 md:grid-cols-2">
        <Gallery title={listing.title} photos={listing.photos.length > 0 ? listing.photos : [PLACEHOLDER_PHOTO]} />

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <ListingTypeBadge type={listing.type} />
            <span className="text-sm font-semibold text-muted">{CATEGORY_LABEL[listing.category]}</span>
            <span className={`inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-extrabold before:h-2 before:w-2 before:rounded-full ${STATUS_CLASS[listing.status]}`}>
              {STATUS_LABEL[listing.status]}
            </span>
          </div>
          <h1 className="mt-3 font-display text-[1.75rem] leading-[1.1] font-extrabold tracking-tight md:text-4xl">{listing.title}</h1>
          <p className="mt-1 text-sm text-muted">Publicada el {formatShortDate(listing.publishedAt)}</p>
          <p className="mt-4 whitespace-pre-wrap text-base leading-relaxed">{listing.description}</p>

          {listing.type === "trueque" && listing.wantedInExchange ? (
            <section className="mt-5 flex gap-3 rounded-[1.25rem] bg-trueque-soft px-4 py-3.5 shadow-[0_0_0_2px_var(--color-ink)]">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-trueque text-white">
                <TypeIcon type="trueque" className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-trueque">Busca a cambio</h2>
                <p className="mt-0.5 text-[0.9375rem] font-semibold">{listing.wantedInExchange}</p>
              </div>
            </section>
          ) : null}

          {listing.type === "prestamo" && listing.loanDuration ? (
            <section className="mt-5 flex gap-3 rounded-[1.25rem] bg-prestamo-soft px-4 py-3.5 shadow-[0_0_0_2px_var(--color-ink)]">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-prestamo text-white">
                <TypeIcon type="prestamo" className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-prestamo">Tiempo del préstamo</h2>
                <p className="mt-0.5 text-[0.9375rem] font-semibold">{listing.loanDuration}</p>
              </div>
            </section>
          ) : null}

          <section className="mt-6">
            <h2 className="text-sm font-extrabold">Zona aproximada</h2>
            <p className="mt-1 text-sm text-muted">{zoneLabel}. Sin dirección exacta.</p>
            <div className="frame mt-3 overflow-hidden">
              <ListingMiniMap
                latitude={listing.latitude}
                longitude={listing.longitude}
                type={listing.type}
                label={zoneLabel}
              />
            </div>
          </section>

          <section className="mt-6">
            <h2 className="text-sm font-extrabold">Quien publica</h2>
            {owner.data ? (
              <Link
                href={`/perfil/${owner.data.id}`}
                className="frame mt-2 flex min-h-11 items-center gap-3 px-3 py-3"
              >
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent font-display text-base font-extrabold text-ink shadow-[0_0_0_2px_var(--color-ink)]"
                >
                  {owner.data.name.charAt(0)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold">{owner.data.name}</span>
                  <span className="mt-0.5 block text-sm text-muted">
                    {formatReputation(owner.data.reputation)} de reputación · {owner.data.completedDeliveries}{" "}
                    {owner.data.completedDeliveries === 1 ? "entrega" : "entregas"}
                  </span>
                </span>
                <span className="text-sm font-bold text-primary">Ver perfil</span>
              </Link>
            ) : owner.isPending ? (
              <div className="skeleton mt-2 h-16 rounded-card" />
            ) : (
              <p className="mt-2 text-sm text-muted">No encontramos a quien publica.</p>
            )}
          </section>

          <div className="mt-6 hidden md:block">
            <InterestActions
              mine={mine}
              unavailable={unavailable}
              pending={interest.isPending}
              error={interest.isError ? errorMessage(interest.error) : ""}
              returnTo={returnTo}
              onInterest={() => interest.mutate()}
            />
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 z-20 border-t-2 border-ink bg-surface px-4 py-3 shadow-[0_-6px_20px_rgba(20,32,27,.08)] md:hidden" style={{ bottom: "calc(4rem + env(safe-area-inset-bottom))" }}>
        <InterestActions
          mine={mine}
          unavailable={unavailable}
          pending={interest.isPending}
          error={interest.isError ? errorMessage(interest.error) : ""}
          returnTo={returnTo}
          onInterest={() => interest.mutate()}
        />
      </div>
    </article>
  );
}

function InterestActions({
  mine,
  unavailable,
  pending,
  error,
  returnTo,
  onInterest,
}: {
  mine: boolean;
  unavailable: boolean;
  pending: boolean;
  error: string;
  returnTo: string;
  onInterest: () => void;
}) {
  const user = useCurrentUser();
  const next = encodeURIComponent(returnTo);

  if (user.isPending) {
    return <div className="skeleton h-12 rounded-full" />;
  }

  if (mine) {
    return <p className="text-sm font-semibold text-muted">Esta publicación es tuya.</p>;
  }

  if (unavailable) {
    return <p className="text-sm font-semibold text-muted">Esta publicación ya no está disponible.</p>;
  }

  if (!user.data) {
    return (
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <ButtonLink href={`/entrar?volver=${next}`} className="w-full sm:w-auto">
          Me interesa
        </ButtonLink>
        <Link href={`/registro?volver=${next}`} className="text-center text-sm font-bold text-primary">
          Crear cuenta
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Button onClick={onInterest} disabled={pending} aria-busy={pending} className="w-full md:w-auto">
        {pending ? "Abriendo el chat…" : "Me interesa"}
      </Button>
      {error ? <p className="mt-2 text-sm font-semibold text-danger">{error}</p> : null}
    </div>
  );
}

function Gallery({ title, photos }: { title: string; photos: string[] }) {
  const [index, setIndex] = useState(0);
  const current = photos[Math.min(index, photos.length - 1)] ?? PLACEHOLDER_PHOTO;

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-line shadow-[0_0_0_2px_var(--color-ink),4px_4px_0_var(--color-ink)]">
        <Image src={current} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" priority />
        {photos.length > 1 ? (
          <div className="absolute inset-x-3 bottom-3 flex justify-between">
            <button
              type="button"
              aria-label="Foto anterior"
              onClick={() => setIndex((value) => (value - 1 + photos.length) % photos.length)}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-surface text-xl font-extrabold shadow-[0_0_0_2px_var(--color-ink),3px_3px_0_var(--color-ink)]"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Foto siguiente"
              onClick={() => setIndex((value) => (value + 1) % photos.length)}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-surface text-xl font-extrabold shadow-[0_0_0_2px_var(--color-ink),3px_3px_0_var(--color-ink)]"
            >
              ›
            </button>
          </div>
        ) : null}
      </div>
      {photos.length > 1 ? (
        <div className="mt-3 flex gap-2" role="group" aria-label={`Fotos de ${title}`}>
          {photos.map((photo, photoIndex) => {
            const selected = photoIndex === index;
            return (
              <button
                key={`${photo}-${photoIndex}`}
                type="button"
                aria-label={`Foto ${photoIndex + 1} de ${photos.length}`}
                aria-pressed={selected}
                onClick={() => setIndex(photoIndex)}
                className={`relative h-16 w-16 cursor-pointer overflow-hidden rounded-[0.9rem] ring-[3px] ring-offset-2 ring-offset-paper ${selected ? "ring-ink" : "ring-transparent opacity-80"}`}
              >
                <Image src={photo} alt="" fill sizes="64px" className="object-cover" />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
