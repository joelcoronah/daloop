import { delay } from "@/lib/api/delay";
import { ApiError } from "@/lib/api/errors";
import { presentUser } from "@/lib/api/present";
import { newId } from "@/lib/ids";
import { readDb, updateDb } from "@/lib/mocks/db";
import { digitsOnly, normalizeText } from "@/lib/text";
import type { LoginInput, RegisterInput, UpdateProfileInput, User } from "@/lib/types";

/**
 * AUTH REAL: `login`, `register`, `logout` y `getCurrentUser` son
 * el único borde de sesión que usa la interfaz.
 *
 * Hoy `login` guarda `sessionUserId` en la base simulada
 * (localStorage). Cuando exista NestJS, estas funciones deben:
 *  1. llamar a POST /auth/login y POST /auth/register
 *  2. dejar que el backend fije una cookie httpOnly
 *  3. leer la sesión en GET /auth/me
 * y dejar de tocar `sessionUserId`.
 */

function requireSession(sessionUserId: string | null): string {
  if (!sessionUserId) {
    throw new ApiError("Inicia sesión para continuar.");
  }
  return sessionUserId;
}

function findUser(db: ReturnType<typeof readDb>, userId: string): User {
  const user = db.users.find((candidate) => candidate.id === userId);
  if (!user) throw new ApiError("No encontramos a esa persona.");
  return user;
}

export async function getCurrentUser(): Promise<User | null> {
  await delay();
  const db = readDb();
  if (!db.sessionUserId) return null;
  const user = db.users.find((candidate) => candidate.id === db.sessionUserId);
  return user ? presentUser(user, db.ratings) : null;
}

export async function login(input: LoginInput): Promise<User> {
  await delay();
  const identifier = normalizeText(input.identifier);
  const phoneDigits = digitsOnly(input.identifier);
  const db = readDb();
  const user = db.users.find((candidate) => {
    const sameEmail = normalizeText(candidate.email) === identifier;
    const samePhone = digitsOnly(candidate.phone) === phoneDigits && phoneDigits.length >= 8;
    return sameEmail || samePhone;
  });

  if (!user || db.passwords[user.id] !== input.password) {
    throw new ApiError("Correo, teléfono o contraseña incorrectos.");
  }

  updateDb((draft) => {
    draft.sessionUserId = user.id;
  });

  return presentUser(user, db.ratings);
}

export async function register(input: RegisterInput): Promise<User> {
  await delay();
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const phone = input.phone.trim();
  const city = input.city.trim();
  const zone = input.zone.trim();

  if (name.length < 2) throw new ApiError("Escribe tu nombre.");
  if (!email.includes("@") || !email.includes(".")) {
    throw new ApiError("Escribe un correo válido.");
  }
  if (digitsOnly(phone).length < 8) throw new ApiError("Escribe un teléfono válido.");
  if (!city || !zone) throw new ApiError("Indica tu ciudad y tu zona.");
  if (input.password.length < 6) {
    throw new ApiError("La contraseña necesita al menos 6 caracteres.");
  }

  const db = readDb();
  const emailTaken = db.users.some((user) => normalizeText(user.email) === email);
  const phoneTaken = db.users.some((user) => digitsOnly(user.phone) === digitsOnly(phone));
  if (emailTaken) throw new ApiError("Ese correo ya está registrado.");
  if (phoneTaken) throw new ApiError("Ese teléfono ya está registrado.");

  const user: User = {
    id: newId("usr"),
    name,
    phone,
    email,
    city,
    zone,
    reputation: 0,
    completedDeliveries: 0,
    registeredAt: new Date().toISOString(),
  };

  updateDb((draft) => {
    draft.users.push(user);
    draft.passwords[user.id] = input.password;
    draft.sessionUserId = user.id;
  });

  return user;
}

export async function logout(): Promise<void> {
  await delay(180);
  updateDb((draft) => {
    draft.sessionUserId = null;
  });
}

export async function updateProfile(input: UpdateProfileInput): Promise<User> {
  await delay();
  const db = readDb();
  const userId = requireSession(db.sessionUserId);
  const current = findUser(db, userId);

  const name = input.name?.trim() ?? current.name;
  const email = (input.email ?? current.email).trim().toLowerCase();
  const phone = (input.phone ?? current.phone).trim();
  const city = input.city?.trim() ?? current.city;
  const zone = input.zone?.trim() ?? current.zone;

  if (name.length < 2) throw new ApiError("Escribe tu nombre.");
  if (!email.includes("@")) throw new ApiError("Escribe un correo válido.");
  if (digitsOnly(phone).length < 8) throw new ApiError("Escribe un teléfono válido.");
  if (!city || !zone) throw new ApiError("Indica tu ciudad y tu zona.");

  const emailTaken = db.users.some(
    (user) => user.id !== userId && normalizeText(user.email) === email,
  );
  const phoneTaken = db.users.some(
    (user) => user.id !== userId && digitsOnly(user.phone) === digitsOnly(phone),
  );
  if (emailTaken) throw new ApiError("Ese correo ya está registrado.");
  if (phoneTaken) throw new ApiError("Ese teléfono ya está registrado.");

  let updated = current;
  updateDb((draft) => {
    const user = draft.users.find((candidate) => candidate.id === userId);
    if (!user) return;
    user.name = name;
    user.email = email;
    user.phone = phone;
    user.city = city;
    user.zone = zone;
    updated = user;
  });

  const fresh = readDb();
  return presentUser(updated, fresh.ratings);
}

export function requireUserId(sessionUserId: string | null): string {
  return requireSession(sessionUserId);
}
