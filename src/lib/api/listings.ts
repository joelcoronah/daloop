import { PLACEHOLDER_PHOTO } from "@/lib/constants";
import { delay } from "@/lib/api/delay";
import { ApiError } from "@/lib/api/errors";
import { distanceKm } from "@/lib/geo";
import { newId } from "@/lib/ids";
import { readDb, updateDb } from "@/lib/mocks/db";
import { normalizeText } from "@/lib/text";
import type {
  CreateListingInput,
  Listing,
  ListingFilters,
  UpdateListingInput,
} from "@/lib/types";

/**
 * Por defecto, explorar muestra disponibles y reservadas.
 * Completadas y cerradas se ven en "Mis publicaciones".
 */
export async function getListings(filters: ListingFilters = {}): Promise<Listing[]> {
  await delay();
  const db = readDb();
  let items = db.listings.slice();

  if (filters.ownerId) {
    items = items.filter((listing) => listing.ownerId === filters.ownerId);
  } else if (filters.status) {
    items = items.filter((listing) => listing.status === filters.status);
  } else {
    items = items.filter(
      (listing) => listing.status === "disponible" || listing.status === "reservada",
    );
  }

  if (filters.ownerId && filters.status) {
    items = items.filter((listing) => listing.status === filters.status);
  }

  if (filters.type && filters.type !== "todos") {
    items = items.filter((listing) => listing.type === filters.type);
  }

  if (filters.category && filters.category !== "todas") {
    items = items.filter((listing) => listing.category === filters.category);
  }

  if (filters.query?.trim()) {
    const query = normalizeText(filters.query);
    items = items.filter((listing) =>
      normalizeText(
        `${listing.title} ${listing.description} ${listing.zone} ${listing.city} ${listing.wantedInExchange ?? ""}`,
      ).includes(query),
    );
  }

  const bounds = filters.bounds;
  if (bounds) {
    items = items.filter(
      (listing) =>
        listing.latitude <= bounds.north &&
        listing.latitude >= bounds.south &&
        listing.longitude <= bounds.east &&
        listing.longitude >= bounds.west,
    );
  }

  if (filters.sort === "cercania" && filters.near) {
    const origin = filters.near;
    items.sort((a, b) => distanceKm(origin, a) - distanceKm(origin, b));
  } else {
    items.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
  }

  return items;
}

export async function getMyListings(status?: Listing["status"]): Promise<Listing[]> {
  const db = readDb();
  if (!db.sessionUserId) {
    throw new ApiError("Inicia sesión para ver tus publicaciones.");
  }
  return getListings({ ownerId: db.sessionUserId, status });
}

export async function getListingById(id: string): Promise<Listing | null> {
  await delay();
  const db = readDb();
  return db.listings.find((listing) => listing.id === id) ?? null;
}

function cleanListingInput(input: CreateListingInput): CreateListingInput {
  const title = input.title.trim();
  const description = input.description.trim();
  const city = input.city.trim();
  const zone = input.zone.trim();

  if (title.length < 4) throw new ApiError("El título es muy corto.");
  if (title.length > 80) throw new ApiError("El título puede tener hasta 80 caracteres.");
  if (description.length < 10) throw new ApiError("Cuéntalo con un poco más de detalle.");
  if (description.length > 2000) throw new ApiError("La descripción es demasiado larga.");
  if (!city || !zone) throw new ApiError("Indica la ciudad y la zona.");
  if (!Number.isFinite(input.latitude) || !Number.isFinite(input.longitude)) {
    throw new ApiError("Marca un punto aproximado en el mapa.");
  }
  if (Math.abs(input.latitude) > 90 || Math.abs(input.longitude) > 180) {
    throw new ApiError("Marca un punto aproximado en el mapa.");
  }

  const photos = input.photos.map((photo) => photo.trim()).filter(Boolean);

  return {
    ...input,
    title,
    description,
    city,
    zone,
    photos: photos.length > 0 ? photos : [PLACEHOLDER_PHOTO],
    wantedInExchange: input.type === "trueque" ? input.wantedInExchange?.trim() : undefined,
    loanDuration: input.type === "prestamo" ? input.loanDuration?.trim() : undefined,
  };
}

export async function createListing(input: CreateListingInput): Promise<Listing> {
  await delay();
  const db = readDb();
  if (!db.sessionUserId) throw new ApiError("Inicia sesión para publicar.");
  const cleaned = cleanListingInput(input);
  const listing: Listing = {
    id: newId("lst"),
    ownerId: db.sessionUserId,
    status: "disponible",
    publishedAt: new Date().toISOString(),
    title: cleaned.title,
    description: cleaned.description,
    type: cleaned.type,
    category: cleaned.category,
    photos: cleaned.photos,
    city: cleaned.city,
    zone: cleaned.zone,
    latitude: cleaned.latitude,
    longitude: cleaned.longitude,
    wantedInExchange: cleaned.wantedInExchange || undefined,
    loanDuration: cleaned.loanDuration || undefined,
  };

  const saved = updateDb((draft) => {
    draft.listings.unshift(listing);
  });

  return saved.listings.find((item) => item.id === listing.id) ?? listing;
}

export async function updateListing(id: string, patch: UpdateListingInput): Promise<Listing> {
  await delay();
  const db = readDb();
  if (!db.sessionUserId) throw new ApiError("Inicia sesión para continuar.");
  const current = db.listings.find((listing) => listing.id === id);
  if (!current) throw new ApiError("No encontramos esa publicación.");
  if (current.ownerId !== db.sessionUserId) {
    throw new ApiError("Solo quien publicó puede modificarla.");
  }

  const nextInput: CreateListingInput = {
    title: patch.title ?? current.title,
    description: patch.description ?? current.description,
    type: patch.type ?? current.type,
    category: patch.category ?? current.category,
    photos: patch.photos ?? current.photos,
    city: patch.city ?? current.city,
    zone: patch.zone ?? current.zone,
    latitude: patch.latitude ?? current.latitude,
    longitude: patch.longitude ?? current.longitude,
    wantedInExchange: patch.wantedInExchange ?? current.wantedInExchange,
    loanDuration: patch.loanDuration ?? current.loanDuration,
  };
  const cleaned = cleanListingInput(nextInput);
  const nextStatus = patch.status ?? current.status;
  const justCompleted = nextStatus === "completada" && current.status !== "completada";

  const saved = updateDb((draft) => {
    const listing = draft.listings.find((item) => item.id === id);
    if (!listing) return;
    listing.title = cleaned.title;
    listing.description = cleaned.description;
    listing.type = cleaned.type;
    listing.category = cleaned.category;
    listing.photos = cleaned.photos;
    listing.city = cleaned.city;
    listing.zone = cleaned.zone;
    listing.latitude = cleaned.latitude;
    listing.longitude = cleaned.longitude;
    listing.status = nextStatus;
    if (cleaned.wantedInExchange) listing.wantedInExchange = cleaned.wantedInExchange;
    else delete listing.wantedInExchange;
    if (cleaned.loanDuration) listing.loanDuration = cleaned.loanDuration;
    else delete listing.loanDuration;

    if (justCompleted) {
      const owner = draft.users.find((user) => user.id === listing.ownerId);
      if (owner) owner.completedDeliveries += 1;
    }
  });

  return saved.listings.find((item) => item.id === id) ?? current;
}
