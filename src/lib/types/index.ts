export type ListingType = "regalo" | "trueque" | "prestamo";

export type ListingCategory =
  | "electronica"
  | "muebles"
  | "hogar"
  | "ropa"
  | "herramientas"
  | "escombros"
  | "otros";

export type ListingStatus = "disponible" | "reservada" | "completada" | "cerrada";

export type MessageType = "texto" | "telefono";

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  zone: string;
  /** Promedio de 0 a 5. Lo calcula la capa de datos a partir de las calificaciones. */
  reputation: number;
  completedDeliveries: number;
  registeredAt: string;
}

/** Lo que ven las demás personas. Teléfono y correo solo se comparten por el chat. */
export type PublicUser = Omit<User, "phone" | "email">;

export interface Listing {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  type: ListingType;
  category: ListingCategory;
  status: ListingStatus;
  photos: string[];
  city: string;
  zone: string;
  latitude: number;
  longitude: number;
  wantedInExchange?: string;
  loanDuration?: string;
  publishedAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  sentAt: string;
  type: MessageType;
}

export interface Conversation {
  id: string;
  listingId: string;
  participantIds: string[];
  messages: Message[];
}

export interface Rating {
  id: string;
  fromUserId: string;
  toUserId: string;
  listingId: string;
  stars: number;
  comment?: string;
  createdAt: string;
}

export interface ListingFilters {
  query?: string;
  type?: ListingType | "todos";
  category?: ListingCategory | "todas";
  status?: ListingStatus;
  ownerId?: string;
  sort?: "recientes" | "cercania";
  near?: { latitude: number; longitude: number };
  /** Zona visible del mapa. */
  bounds?: MapBounds;
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface CreateListingInput {
  title: string;
  description: string;
  type: ListingType;
  category: ListingCategory;
  photos: string[];
  city: string;
  zone: string;
  latitude: number;
  longitude: number;
  wantedInExchange?: string;
  loanDuration?: string;
}

export type UpdateListingInput = Partial<
  CreateListingInput & { status: ListingStatus }
>;

export interface RegisterInput {
  name: string;
  phone: string;
  email: string;
  city: string;
  zone: string;
  password: string;
}

export interface LoginInput {
  identifier: string;
  password: string;
}

export interface UpdateProfileInput {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  zone?: string;
}

export interface CreateRatingInput {
  toUserId: string;
  listingId: string;
  stars: number;
  comment?: string;
}

export interface ConversationSummary {
  id: string;
  listingId: string;
  listingTitle: string;
  listingType: ListingType;
  /** null si la publicación no tiene fotos. */
  listingPhoto: string | null;
  otherUser: PublicUser;
  lastMessage: Message | null;
}

export interface ConversationDetail {
  id: string;
  listingId: string;
  listingTitle: string;
  participants: PublicUser[];
  messages: Message[];
}

/** Alguien que escribió por una publicación tuya, y si ya le calificaste por ella. */
export interface ListingContact {
  user: PublicUser;
  rated: boolean;
}

/** Calificación tal como se ve en un perfil. `author` es null si esa cuenta ya no existe. */
export interface ReceivedRating {
  id: string;
  stars: number;
  comment?: string;
  createdAt: string;
  author: Pick<PublicUser, "id" | "name"> | null;
}

export interface RankingEntry {
  position: number;
  user: PublicUser;
}
