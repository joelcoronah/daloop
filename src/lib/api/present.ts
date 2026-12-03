import type { PublicUser, Rating, User } from "@/lib/types";

export function averageReputation(ratings: Rating[]): number {
  if (ratings.length === 0) return 0;
  const total = ratings.reduce((sum, rating) => sum + rating.stars, 0);
  return Math.round((total / ratings.length) * 10) / 10;
}

export function presentUser(user: User, ratings: Rating[]): User {
  const received = ratings.filter((rating) => rating.toUserId === user.id);
  return { ...user, reputation: averageReputation(received) };
}

export function presentPublicUser(user: User, ratings: Rating[]): PublicUser {
  const full = presentUser(user, ratings);
  return {
    id: full.id,
    name: full.name,
    city: full.city,
    zone: full.zone,
    reputation: full.reputation,
    completedDeliveries: full.completedDeliveries,
    registeredAt: full.registeredAt,
  };
}
