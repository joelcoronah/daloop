import type { ListingCategory, ListingStatus, ListingType } from "@/lib/types";

/** Único lugar para cambiar el nombre de la app. */
export const APP_NAME = "Daloop";

export const APP_TAGLINE = "Regala, presta o cambia lo que ya no usas, con gente de tu zona.";

export const REPUTATION_LINE =
  "La reputación se gana al completar entregas y recibir buenas calificaciones.";

/** Cuenta de demostración. Todas las personas de ejemplo usan esta contraseña. */
export const DEMO_LOGIN = "camila@correo.ve";
export const DEMO_PASSWORD = "trueka123";

/** Valencia, Venezuela. El mapa abre aquí si la persona no comparte su ubicación. */
export const DEFAULT_MAP_CENTER = {
  latitude: 10.1621,
  longitude: -68.0077,
  zoom: 13,
};

export const PLACEHOLDER_PHOTO =
  "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1200&q=80";

export const LISTING_TYPE_LABEL: Record<ListingType, string> = {
  regalo: "Regalo",
  trueque: "Trueque",
  prestamo: "Préstamo",
};

export const LISTING_TYPE_DESCRIPTION: Record<ListingType, string> = {
  regalo: "Se entrega gratis. También sirve para lo que quieres que alguien se lleve.",
  trueque: "Se cambia por otra cosa.",
  prestamo: "Se presta por un tiempo y se devuelve.",
};

export const LISTING_TYPES: ListingType[] = ["regalo", "trueque", "prestamo"];

export const CATEGORY_LABEL: Record<ListingCategory, string> = {
  electronica: "Electrónica",
  muebles: "Muebles",
  hogar: "Hogar",
  ropa: "Ropa",
  herramientas: "Herramientas",
  escombros: "Escombros y materiales",
  otros: "Otros",
};

export const CATEGORIES: ListingCategory[] = [
  "electronica",
  "muebles",
  "hogar",
  "ropa",
  "herramientas",
  "escombros",
  "otros",
];

export const STATUS_LABEL: Record<ListingStatus, string> = {
  disponible: "Disponible",
  reservada: "Reservada",
  completada: "Completada",
  cerrada: "Cerrada",
};

export const LISTING_STATUSES: ListingStatus[] = [
  "disponible",
  "reservada",
  "completada",
  "cerrada",
];
