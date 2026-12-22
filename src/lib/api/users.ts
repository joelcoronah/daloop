import { delay } from "@/lib/api/delay";
import { ApiError } from "@/lib/api/errors";
import { presentPublicUser, presentUser } from "@/lib/api/present";
import { newId } from "@/lib/ids";
import { readDb, updateDb } from "@/lib/mocks/db";
import { normalizeText } from "@/lib/text";
import type { CreateRatingInput, PublicUser, RankingEntry, Rating, ReceivedRating } from "@/lib/types";

export async function getUserById(id: string): Promise<PublicUser | null> {
  await delay();
  const db = readDb();
  const user = db.users.find((candidate) => candidate.id === id);
  if (!user) return null;
  return presentPublicUser(user, db.ratings);
}

/** Calificaciones que recibió una persona, de la más reciente a la más antigua. */
export async function getReceivedRatings(userId: string): Promise<ReceivedRating[]> {
  await delay();
  const db = readDb();
  return db.ratings
    .filter((rating) => rating.toUserId === userId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .map((rating) => {
      const author = db.users.find((user) => user.id === rating.fromUserId);
      return {
        id: rating.id,
        stars: rating.stars,
        comment: rating.comment,
        createdAt: rating.createdAt,
        author: author ? { id: author.id, name: author.name } : null,
      };
    });
}

export async function getRanking(city?: string): Promise<RankingEntry[]> {
  await delay();
  const db = readDb();
  const wanted = city && city !== "todas" ? normalizeText(city) : null;

  const ranked = db.users
    .filter((user) => !wanted || normalizeText(user.city) === wanted)
    .map((user) => presentUser(user, db.ratings))
    .filter((user) => user.reputation > 0 || user.completedDeliveries > 0)
    .sort(
      (a, b) =>
        b.reputation - a.reputation || b.completedDeliveries - a.completedDeliveries,
    );

  return ranked.map((user, index) => ({
    position: index + 1,
    user: {
      id: user.id,
      name: user.name,
      city: user.city,
      zone: user.zone,
      reputation: user.reputation,
      completedDeliveries: user.completedDeliveries,
      registeredAt: user.registeredAt,
    },
  }));
}

export async function getCities(): Promise<string[]> {
  await delay(120);
  const db = readDb();
  return [...new Set(db.users.map((user) => user.city))].sort((a, b) => a.localeCompare(b, "es"));
}

export async function createRating(input: CreateRatingInput): Promise<Rating> {
  await delay();
  const db = readDb();
  if (!db.sessionUserId) throw new ApiError("Inicia sesión para calificar.");
  if (input.toUserId === db.sessionUserId) {
    throw new ApiError("No puedes calificarte a ti.");
  }
  if (!Number.isInteger(input.stars) || input.stars < 1 || input.stars > 5) {
    throw new ApiError("Elige de 1 a 5 estrellas.");
  }

  const listing = db.listings.find((item) => item.id === input.listingId);
  if (!listing) throw new ApiError("No encontramos esa publicación.");
  if (listing.status !== "completada") {
    throw new ApiError("Puedes calificar cuando la entrega esté completada.");
  }

  const involved =
    listing.ownerId === db.sessionUserId || listing.ownerId === input.toUserId;
  if (!involved) throw new ApiError("Esa calificación no corresponde a esta publicación.");

  const already = db.ratings.some(
    (rating) =>
      rating.fromUserId === db.sessionUserId &&
      rating.toUserId === input.toUserId &&
      rating.listingId === input.listingId,
  );
  if (already) throw new ApiError("Ya calificaste a esta persona por esta publicación.");

  const rating: Rating = {
    id: newId("rat"),
    fromUserId: db.sessionUserId,
    toUserId: input.toUserId,
    listingId: input.listingId,
    stars: input.stars,
    comment: input.comment?.trim() || undefined,
    createdAt: new Date().toISOString(),
  };

  updateDb((draft) => {
    draft.ratings.push(rating);
  });

  return rating;
}
