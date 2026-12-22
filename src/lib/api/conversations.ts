import { delay } from "@/lib/api/delay";
import { ApiError } from "@/lib/api/errors";
import { presentPublicUser } from "@/lib/api/present";
import { newId } from "@/lib/ids";
import { readDb, updateDb } from "@/lib/mocks/db";
import type {
  ConversationDetail,
  ConversationSummary,
  ListingContact,
  Message,
} from "@/lib/types";

function requireUser(db: ReturnType<typeof readDb>): string {
  if (!db.sessionUserId) throw new ApiError("Inicia sesión para escribir.");
  return db.sessionUserId;
}

export async function getConversations(): Promise<ConversationSummary[]> {
  await delay();
  const db = readDb();
  const userId = requireUser(db);

  const summaries = db.conversations
    .filter((conversation) => conversation.participantIds.includes(userId))
    .map((conversation) => {
      const listing = db.listings.find((item) => item.id === conversation.listingId);
      const otherId = conversation.participantIds.find((id) => id !== userId);
      const other = db.users.find((user) => user.id === otherId);
      const lastMessage = conversation.messages.at(-1) ?? null;
      if (!listing || !other) return null;
      const summary: ConversationSummary = {
        id: conversation.id,
        listingId: listing.id,
        listingTitle: listing.title,
        listingType: listing.type,
        listingPhoto: listing.photos[0] ?? null,
        otherUser: presentPublicUser(other, db.ratings),
        lastMessage,
      };
      return summary;
    })
    .filter((summary): summary is ConversationSummary => summary !== null);

  summaries.sort((a, b) => {
    const aTime = a.lastMessage?.sentAt ?? "";
    const bTime = b.lastMessage?.sentAt ?? "";
    return aTime < bTime ? 1 : -1;
  });

  return summaries;
}

export async function getConversation(id: string): Promise<ConversationDetail | null> {
  await delay();
  const db = readDb();
  const userId = requireUser(db);
  const conversation = db.conversations.find((item) => item.id === id);
  if (!conversation || !conversation.participantIds.includes(userId)) return null;
  const listing = db.listings.find((item) => item.id === conversation.listingId);
  if (!listing) return null;

  const participants = conversation.participantIds
    .map((participantId) => db.users.find((user) => user.id === participantId))
    .filter((user): user is NonNullable<typeof user> => !!user)
    .map((user) => presentPublicUser(user, db.ratings));

  return {
    id: conversation.id,
    listingId: listing.id,
    listingTitle: listing.title,
    participants,
    messages: conversation.messages.slice(),
  };
}

/**
 * Personas que escribieron por una publicación propia. Sirve para elegir
 * con quién se hizo la entrega al completarla y calificar.
 */
export async function getListingContacts(listingId: string): Promise<ListingContact[]> {
  await delay(200);
  const db = readDb();
  const userId = requireUser(db);
  const listing = db.listings.find((item) => item.id === listingId);
  if (!listing) throw new ApiError("No encontramos esa publicación.");
  if (listing.ownerId !== userId) {
    throw new ApiError("Solo quien publicó puede ver con quién conversó.");
  }

  const otherIds = new Set(
    db.conversations
      .filter(
        (conversation) =>
          conversation.listingId === listingId && conversation.participantIds.includes(userId),
      )
      .flatMap((conversation) => conversation.participantIds.filter((id) => id !== userId)),
  );

  return [...otherIds]
    .map((id) => db.users.find((user) => user.id === id))
    .filter((user): user is NonNullable<typeof user> => !!user)
    .map((user) => ({
      user: presentPublicUser(user, db.ratings),
      rated: db.ratings.some(
        (rating) =>
          rating.fromUserId === userId &&
          rating.toUserId === user.id &&
          rating.listingId === listingId,
      ),
    }));
}

export async function getOrCreateConversation(listingId: string): Promise<ConversationDetail> {
  await delay();
  const db = readDb();
  const userId = requireUser(db);
  const listing = db.listings.find((item) => item.id === listingId);
  if (!listing) throw new ApiError("No encontramos esa publicación.");
  if (listing.ownerId === userId) {
    throw new ApiError("Esta publicación es tuya.");
  }
  if (listing.status === "cerrada" || listing.status === "completada") {
    throw new ApiError("Esta publicación ya no está disponible.");
  }

  const existing = db.conversations.find(
    (conversation) =>
      conversation.listingId === listingId &&
      conversation.participantIds.includes(userId) &&
      conversation.participantIds.includes(listing.ownerId),
  );

  if (!existing) {
    const createdId = newId("conv");
    updateDb((draft) => {
      draft.conversations.unshift({
        id: createdId,
        listingId,
        participantIds: [listing.ownerId, userId],
        messages: [],
      });
    });
    const detail = await getConversation(createdId);
    if (!detail) throw new ApiError("No pudimos abrir la conversación.");
    return detail;
  }

  const detail = await getConversation(existing.id);
  if (!detail) throw new ApiError("No pudimos abrir la conversación.");
  return detail;
}

async function appendMessage(
  conversationId: string,
  message: Omit<Message, "id" | "sentAt">,
): Promise<Message> {
  const db = readDb();
  const userId = requireUser(db);
  const conversation = db.conversations.find((item) => item.id === conversationId);
  if (!conversation || !conversation.participantIds.includes(userId)) {
    throw new ApiError("No encontramos esa conversación.");
  }
  if (message.senderId !== userId) {
    throw new ApiError("No puedes escribir en nombre de otra persona.");
  }

  const saved: Message = {
    ...message,
    id: newId("msg"),
    sentAt: new Date().toISOString(),
  };

  updateDb((draft) => {
    const current = draft.conversations.find((item) => item.id === conversationId);
    current?.messages.push(saved);
  });

  return saved;
}

export async function sendMessage(conversationId: string, text: string): Promise<Message> {
  await delay(220);
  const db = readDb();
  const userId = requireUser(db);
  const trimmed = text.trim();
  if (!trimmed) throw new ApiError("Escribe un mensaje.");
  if (trimmed.length > 1000) throw new ApiError("El mensaje es demasiado largo.");
  return appendMessage(conversationId, { senderId: userId, text: trimmed, type: "texto" });
}

/** La confirmación ("¿Quieres compartir tu número?") vive en la interfaz, antes de llamar aquí. */
export async function sharePhone(conversationId: string): Promise<Message> {
  await delay(220);
  const db = readDb();
  const userId = requireUser(db);
  const user = db.users.find((candidate) => candidate.id === userId);
  if (!user) throw new ApiError("Inicia sesión para continuar.");
  return appendMessage(conversationId, {
    senderId: userId,
    text: user.phone,
    type: "telefono",
  });
}
