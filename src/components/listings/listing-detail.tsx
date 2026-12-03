"use client";

import { useCurrentUser } from "@/components/auth/use-current-user";
import { ListingTypeBadge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";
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
  loading: () => <div className="h-44 animate-pulse rounded-2xl bg-line motion-reduce:animate-none" />,
});

const STATUS_CLASS: Record<ListingStatus, string> = {
  disponible: "bg-primary-soft text-primary",
  reservada: "bg-trueque-soft text-trueque",
  completada: "bg-prestamo-soft text-prestamo",
  cerrada: "bg-danger-soft text-danger",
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
        <div className="h-8 w-40 animate-pulse rounded-full bg-line motion-reduce:animate-none" />
        <div className="mt-4 h-72 animate-pulse rounded-3xl bg-line motion-reduce:animate-none" />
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
      <Link href="/" className="inline-flex min-h-11 items-center text-sm font-bold text-primary">
        ← Volver a explorar
      </Link>

      <div className="mt-3 grid items-start gap-6 md:grid-cols-2">
        <Gallery title={listing.title} photos={listing.photos.length > 0 ? listing.photos : [PLACEHOLDER_PHOTO]} />

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <ListingTypeBadge type={listing.type} />
            <span className="text-sm font-semibold text-muted">{CATEGORY_LABEL[listing.category]}</span>
            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${STATUS_CLASS[listing.status]}`}>
              {STATUS_LABEL[listing.status]}
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight">{listing.title}</h1>
          <p className="mt-1 text-sm text-muted">Publicada el {formatShortDate(listing.publishedAt)}</p>
          <p className="mt-4 whitespace-pre-wrap text-base leading-relaxed">{listing.description}</p>

          {listing.type === "trueque" && listing.wantedInExchange ? (
            <section className="mt-5 rounded-2xl bg-trueque-soft px-4 py-3">
              <h2 className="text-sm font-extrabold text-trueque">Busca a cambio</h2>
              <p className="mt-1 text-sm">{listing.wantedInExchange}</p>
            </section>
          ) : null}

          {listing.type === "prestamo" && listing.loanDuration ? (
            <section className="mt-5 rounded-2xl bg-prestamo-soft px-4 py-3">
              <h2 className="text-sm font-extrabold text-prestamo">Tiempo del préstamo</h2>
              <p className="mt-1 text-sm">{listing.loanDuration}</p>
            </section>
          ) : null}

          <section className="mt-6">
            <h2 className="text-sm font-extrabold">Zona aproximada</h2>
            <p className="mt-1 text-sm text-muted">{zoneLabel}. Sin dirección exacta.</p>
            <div className="mt-3 overflow-hidden rounded-2xl ring-1 ring-line">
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
                className="mt-2 flex min-h-11 items-center justify-between gap-3 rounded-2xl bg-surface px-4 py-3 ring-1 ring-line"
              >
                <span>
                  <span className="block font-extrabold">{owner.data.name}</span>
                  <span className="mt-0.5 block text-sm text-muted">
                    {formatReputation(owner.data.reputation)} de reputación · {owner.data.completedDeliveries}{" "}
                    {owner.data.completedDeliveries === 1 ? "entrega" : "entregas"}
                  </span>
                </span>
                <span className="text-sm font-bold text-primary">Ver perfil</span>
              </Link>
            ) : owner.isPending ? (
              <div className="mt-2 h-16 animate-pulse rounded-2xl bg-line motion-reduce:animate-none" />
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

      <div className="fixed inset-x-0 z-20 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur md:hidden" style={{ bottom: "calc(4rem + env(safe-area-inset-bottom))" }}>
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
    return <div className="h-11 animate-pulse rounded-full bg-line motion-reduce:animate-none" />;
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
      <Button onClick={onInterest} disabled={pending} className="w-full md:w-auto">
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
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-line">
        <Image src={current} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" priority />
        {photos.length > 1 ? (
          <div className="absolute inset-x-3 bottom-3 flex justify-between">
            <button
              type="button"
              aria-label="Foto anterior"
              onClick={() => setIndex((value) => (value - 1 + photos.length) % photos.length)}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-surface/95 text-lg font-bold"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Foto siguiente"
              onClick={() => setIndex((value) => (value + 1) % photos.length)}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-surface/95 text-lg font-bold"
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
                className={`relative h-16 w-16 cursor-pointer overflow-hidden rounded-xl ring-2 ${selected ? "ring-primary" : "ring-transparent"}`}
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
