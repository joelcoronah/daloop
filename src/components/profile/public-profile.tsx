"use client";

import { useCurrentUser } from "@/components/auth/use-current-user";
import { ListingCard } from "@/components/listings/listing-card";
import { ProfileStats } from "@/components/profile/profile-stats";
import { ReceivedRatings } from "@/components/profile/received-ratings";
import { Avatar } from "@/components/ui/avatar";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState, ErrorState } from "@/components/ui/empty-state";
import { errorMessage, getListings, getUserById } from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";
import type { ListingFilters, PublicUser } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

export function PublicProfile({ id }: { id: string }) {
  const user = useQuery({
    queryKey: queryKeys.user(id),
    queryFn: () => getUserById(id),
  });

  if (user.isPending) return <PublicProfileSkeleton />;

  if (user.isError) {
    return (
      <div className="mx-auto w-full max-w-lg px-4 py-8">
        <ErrorState description={errorMessage(user.error)} onRetry={() => void user.refetch()} />
      </div>
    );
  }

  if (!user.data) {
    return (
      <div className="mx-auto w-full max-w-lg px-4 py-8">
        <EmptyState
          title="No encontramos a esta persona"
          description="Puede que el enlace esté incompleto o que ya no tenga cuenta."
          action={
            <ButtonLink href="/" variant="secondary">
              Volver a explorar
            </ButtonLink>
          }
        />
      </div>
    );
  }

  return <ProfileBody user={user.data} />;
}

export function PublicProfileSkeleton() {
  return (
    <div role="status" className="mx-auto w-full max-w-2xl px-4 py-6 md:py-10">
      <span className="sr-only">Cargando el perfil</span>
      <div className="flex items-center gap-3">
        <div className="skeleton h-11 w-11 rounded-control" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-7 w-48 rounded-control" />
          <div className="skeleton h-4 w-32 rounded-control" />
        </div>
      </div>
      <div className="skeleton mt-5 h-[4.75rem] rounded-card" />
      <div className="skeleton mt-8 h-32 rounded-card" />
    </div>
  );
}

function ProfileBody({ user }: { user: PublicUser }) {
  const currentUser = useCurrentUser();
  const mine = currentUser.data?.id === user.id;

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6 md:py-10">
      {mine ? (
        <p className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-muted">
          Así ven tu perfil las demás personas.
          <Link href="/perfil" className="inline-flex min-h-11 items-center font-medium text-primary">
            Ir a tu cuenta
          </Link>
        </p>
      ) : null}
      <div className="flex items-center gap-3">
        <Avatar name={user.name} />
        <div className="min-w-0">
          <h1 className="font-display text-[1.75rem] leading-[1.1] font-semibold break-words md:text-4xl">
            {user.name}
          </h1>
          <p className="mt-1 text-muted">
            {user.zone}, {user.city}
          </p>
        </div>
      </div>
      <div className="mt-5">
        <ProfileStats user={user} />
      </div>
      <AvailableListings ownerId={user.id} />
      <ReceivedRatings userId={user.id} emptyText="Aparecen cuando alguien califica una entrega hecha con esta persona." />
    </div>
  );
}

function AvailableListings({ ownerId }: { ownerId: string }) {
  const filters: ListingFilters = { ownerId, status: "disponible" };
  const listings = useQuery({
    queryKey: queryKeys.listings(filters),
    queryFn: () => getListings(filters),
  });

  return (
    <section className="mt-8">
      <h2 className="font-display text-lg font-semibold">Lo que ofrece ahora</h2>
      <div className="mt-3">
        {listings.isPending ? (
          <div role="status">
            <span className="sr-only">Cargando sus publicaciones</span>
            <div className="skeleton h-32 rounded-card" />
          </div>
        ) : listings.isError ? (
          <ErrorState description={errorMessage(listings.error)} onRetry={() => void listings.refetch()} />
        ) : listings.data.length === 0 ? (
          <EmptyState title="Nada disponible ahora" description="Cuando publique algo, aparecerá aquí." />
        ) : (
          <ul className="space-y-3">
            {listings.data.map((listing) => (
              <li key={listing.id}>
                <ListingCard listing={listing} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
