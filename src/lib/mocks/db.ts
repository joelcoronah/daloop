import type { Conversation, Listing, Rating, User } from "@/lib/types";
import { ApiError } from "@/lib/api/errors";
import {
  seedConversations,
  seedListings,
  seedPasswords,
  seedRatings,
  seedUsers,
} from "@/lib/mocks/seed";
import { stateListings, stateUsers } from "@/lib/mocks/seed-states";
import { DEMO_PASSWORD } from "@/lib/constants";

/**
 * Base simulada.
 *
 * Vive en memoria y, en el navegador, también en localStorage
 * (`trueka.mock.v1`) para que publicar, chatear y calificar
 * sobrevivan a un refresco.
 *
 * API REAL: este archivo no se migra. Cuando exista el backend
 * NestJS, las funciones de `src/lib/api/` dejan de llamar a
 * `readDb` / `updateDb` y pasan a hacer fetch. La firma pública
 * de esas funciones se mantiene.
 *
 * Sesión: `sessionUserId` reemplaza, por ahora, a la cookie de
 * autenticación. El punto exacto está marcado en `src/lib/api/auth.ts`.
 *
 * CONTRASEÑAS: aquí están en claro, y solo con cuentas de ejemplo.
 * En el backend se guardan con hash. No pongas claves reales.
 */
export interface MockDatabase {
  version: 5;
  users: User[];
  passwords: Record<string, string>;
  listings: Listing[];
  conversations: Conversation[];
  ratings: Rating[];
  sessionUserId: string | null;
}

export const MOCK_STORAGE_KEY = "trueka.mock.v1";

const SEED: MockDatabase = {
  version: 5,
  users: [...seedUsers, ...stateUsers],
  passwords: {
    ...seedPasswords,
    ...Object.fromEntries(stateUsers.map((user) => [user.id, DEMO_PASSWORD])),
  },
  listings: [...seedListings, ...stateListings],
  conversations: seedConversations,
  ratings: seedRatings,
  sessionUserId: null,
};

let memory: MockDatabase | null = null;

function isDatabase(value: unknown): value is MockDatabase {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<MockDatabase>;
  return (
    candidate.version === 5 &&
    Array.isArray(candidate.users) &&
    Array.isArray(candidate.listings) &&
    Array.isArray(candidate.conversations) &&
    Array.isArray(candidate.ratings) &&
    !!candidate.passwords
  );
}

function load(): MockDatabase {
  if (typeof window === "undefined") {
    return structuredClone(SEED);
  }

  if (memory) return memory;

  try {
    const raw = window.localStorage.getItem(MOCK_STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isDatabase(parsed)) {
        memory = parsed;
        return memory;
      }
    }
  } catch {
    // Si el JSON está corrupto, se vuelve a la semilla.
  }

  memory = structuredClone(SEED);
  window.localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(memory));
  return memory;
}

export function readDb(): MockDatabase {
  return structuredClone(load());
}

export function updateDb(mutate: (draft: MockDatabase) => void): MockDatabase {
  if (typeof window === "undefined") {
    throw new ApiError("La capa de datos simulada solo corre en el navegador.");
  }

  // Se muta una copia: si no se puede guardar (cuota llena), la memoria queda como estaba.
  const draft = structuredClone(load());
  mutate(draft);
  try {
    window.localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    throw new ApiError(
      "No queda espacio en este navegador para guardar más. Prueba con menos fotos.",
    );
  }
  memory = draft;
  return structuredClone(draft);
}
