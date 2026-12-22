/**
 * Aviso de "quiero ver el mapa" desde la barra inferior, que vive fuera de Explorar.
 * Es un contador y no un evento: Next conserva la pantalla oculta al navegar, y un evento se perdería mientras no se ve.
 */
let requests = 0;
const listeners = new Set<() => void>();

export function requestMapView(): void {
  requests += 1;
  for (const listener of listeners) listener();
}

export function subscribeToMapViewRequests(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getMapViewRequests(): number {
  return requests;
}
