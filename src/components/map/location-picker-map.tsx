"use client";

import { pinIcon } from "@/components/map/listing-mini-map";
import { SafeMap } from "@/components/map/safe-map";
import { Button } from "@/components/ui/button";
import { DEFAULT_MAP_CENTER } from "@/lib/constants";
import type { GeoPoint } from "@/lib/geo";
import type { ListingType } from "@/lib/types";
import { readStoredRegion } from "@/lib/venezuela-states";
import type L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useMemo, useState } from "react";
import { Marker, TileLayer, useMap, useMapEvents } from "react-leaflet";

const PICK_ZOOM = 16;

function initialView(): { center: [number, number]; zoom: number } {
  const region = readStoredRegion();
  if (!region) {
    return {
      center: [DEFAULT_MAP_CENTER.latitude, DEFAULT_MAP_CENTER.longitude],
      zoom: DEFAULT_MAP_CENTER.zoom,
    };
  }
  return { center: [region.latitude, region.longitude], zoom: Math.max(region.zoom, 11) };
}

/** Entrega la instancia del mapa a los botones, que viven fuera del contenedor de Leaflet. */
function MapBridge({
  onReady,
  onPick,
}: {
  onReady: (map: L.Map) => void;
  onPick: (point: GeoPoint) => void;
}) {
  const map = useMap();
  useEffect(() => {
    onReady(map);
  }, [map, onReady]);
  useMapEvents({
    click(event) {
      onPick({ latitude: event.latlng.lat, longitude: event.latlng.lng });
    },
  });
  return null;
}

export default function LocationPickerMap({
  value,
  onChange,
  type,
  invalid,
}: {
  value: GeoPoint | null;
  onChange: (point: GeoPoint) => void;
  type: ListingType;
  invalid: boolean;
}) {
  const [view] = useState(initialView);
  const [map, setMap] = useState<L.Map | null>(null);
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState("");
  const icon = useMemo(() => pinIcon(type), [type]);

  function locateMe() {
    if (locating) return;
    if (!("geolocation" in navigator)) {
      setGeoError("Tu navegador no comparte la ubicación. Toca el mapa para marcar el punto.");
      return;
    }
    setLocating(true);
    setGeoError("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const point = { latitude: position.coords.latitude, longitude: position.coords.longitude };
        onChange(point);
        map?.setView([point.latitude, point.longitude], PICK_ZOOM);
        setLocating(false);
      },
      (error) => {
        setGeoError(
          error.code === error.PERMISSION_DENIED
            ? "No diste permiso para usar tu ubicación. Toca el mapa para marcar el punto."
            : "No pudimos saber dónde estás. Toca el mapa para marcar el punto.",
        );
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    );
  }

  function markCenter() {
    if (!map) return;
    const center = map.getCenter();
    onChange({ latitude: center.lat, longitude: center.lng });
  }

  return (
    <div>
      <div
        className={`overflow-hidden rounded-card ring-1 ${invalid ? "ring-danger" : "ring-line"}`}
      >
        <SafeMap center={view.center} zoom={view.zoom} className="h-60 w-full md:h-72">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapBridge onReady={setMap} onPick={onChange} />
          {value ? (
            <Marker
              position={[value.latitude, value.longitude]}
              icon={icon}
              draggable
              title="Punto aproximado"
              eventHandlers={{
                dragend(event) {
                  const marker = event.target as L.Marker;
                  const next = marker.getLatLng();
                  onChange({ latitude: next.lat, longitude: next.lng });
                },
              }}
            />
          ) : null}
        </SafeMap>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="secondary" onClick={locateMe} loading={locating}>
          {locating ? "Buscando…" : "Usar mi ubicación"}
        </Button>
        <Button variant="ghost" onClick={markCenter} disabled={!map}>
          Marcar el centro del mapa
        </Button>
      </div>
      <p className="mt-2 text-sm text-muted" aria-live="polite">
        {geoError ||
          (value
            ? "Punto marcado. Puedes arrastrarlo o tocar otro lugar."
            : "Toca el mapa donde está, más o menos.")}
      </p>
    </div>
  );
}
