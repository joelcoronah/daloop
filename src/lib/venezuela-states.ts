/**
 * Estados de Venezuela (23) más el Distrito Capital, con un centro y zoom estáticos
 * para encuadrar el mapa al elegir una región en Explorar.
 */
export interface VenezuelaState {
  slug: string;
  name: string;
  latitude: number;
  longitude: number;
  zoom: number;
}

export const VENEZUELA_STATES: readonly VenezuelaState[] = [
  { slug: "amazonas", name: "Amazonas", latitude: 3.5, longitude: -66.0, zoom: 6 },
  { slug: "anzoategui", name: "Anzoátegui", latitude: 8.9, longitude: -64.6, zoom: 7 },
  { slug: "apure", name: "Apure", latitude: 7.2, longitude: -68.5, zoom: 7 },
  { slug: "aragua", name: "Aragua", latitude: 10.0, longitude: -67.3, zoom: 9 },
  { slug: "barinas", name: "Barinas", latitude: 8.3, longitude: -69.7, zoom: 7 },
  { slug: "bolivar", name: "Bolívar", latitude: 6.3, longitude: -63.5, zoom: 6 },
  { slug: "carabobo", name: "Carabobo", latitude: 10.1621, longitude: -68.0077, zoom: 10 },
  { slug: "cojedes", name: "Cojedes", latitude: 9.3, longitude: -68.4, zoom: 8 },
  { slug: "delta-amacuro", name: "Delta Amacuro", latitude: 8.8, longitude: -61.5, zoom: 7 },
  { slug: "distrito-capital", name: "Distrito Capital", latitude: 10.4806, longitude: -66.9036, zoom: 11 },
  { slug: "falcon", name: "Falcón", latitude: 11.0, longitude: -69.9, zoom: 7 },
  { slug: "guarico", name: "Guárico", latitude: 8.7, longitude: -66.5, zoom: 7 },
  { slug: "la-guaira", name: "La Guaira", latitude: 10.58, longitude: -66.85, zoom: 10 },
  { slug: "lara", name: "Lara", latitude: 10.1, longitude: -69.8, zoom: 8 },
  { slug: "merida", name: "Mérida", latitude: 8.6, longitude: -71.15, zoom: 8 },
  { slug: "miranda", name: "Miranda", latitude: 10.25, longitude: -66.4, zoom: 9 },
  { slug: "monagas", name: "Monagas", latitude: 9.3, longitude: -63.0, zoom: 7 },
  { slug: "nueva-esparta", name: "Nueva Esparta", latitude: 10.95, longitude: -64.0, zoom: 9 },
  { slug: "portuguesa", name: "Portuguesa", latitude: 9.1, longitude: -69.3, zoom: 8 },
  { slug: "sucre", name: "Sucre", latitude: 10.4, longitude: -63.6, zoom: 8 },
  { slug: "tachira", name: "Táchira", latitude: 7.9, longitude: -72.1, zoom: 8 },
  { slug: "trujillo", name: "Trujillo", latitude: 9.4, longitude: -70.5, zoom: 8 },
  { slug: "yaracuy", name: "Yaracuy", latitude: 10.3, longitude: -68.7, zoom: 9 },
  { slug: "zulia", name: "Zulia", latitude: 9.8, longitude: -72.0, zoom: 7 },
];

export const REGION_PARAM = "estado";
const REGION_STORAGE_KEY = "daloop:estado";

export function findVenezuelaState(slug: string | null | undefined): VenezuelaState | null {
  if (!slug) return null;
  return VENEZUELA_STATES.find((state) => state.slug === slug) ?? null;
}

/** Lee la región guardada en el navegador. Devuelve null si no hay o si el almacenamiento no está disponible. */
export function readStoredRegion(): VenezuelaState | null {
  try {
    return findVenezuelaState(window.localStorage.getItem(REGION_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function storeRegion(slug: string): void {
  try {
    window.localStorage.setItem(REGION_STORAGE_KEY, slug);
  } catch {
    // Sin almacenamiento (modo privado, bloqueado): la URL conserva la elección.
  }
}
