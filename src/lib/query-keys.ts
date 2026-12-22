import type { ListingFilters } from "@/lib/types";

export const queryKeys = {
  listings: (filters: ListingFilters = {}) => ["listings", filters] as const,
  listing: (id: string) => ["listing", id] as const,
  conversations: () => ["conversations"] as const,
  conversation: (id: string) => ["conversation", id] as const,
  currentUser: () => ["current-user"] as const,
  user: (id: string) => ["user", id] as const,
  receivedRatings: (userId: string) => ["user", userId, "ratings"] as const,
  cities: () => ["cities"] as const,
  ranking: (city?: string) => ["ranking", city ?? "todas"] as const,
  myListings: (status?: string) => ["my-listings", status ?? "todas"] as const,
  listingContacts: (listingId: string) => ["listing-contacts", listingId] as const,
};
