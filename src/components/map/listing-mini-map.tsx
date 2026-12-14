"use client";

import type { ListingType } from "@/lib/types";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Circle, Marker, TileLayer } from "react-leaflet";
import { SafeMap } from "@/components/map/safe-map";
import { typeIconSvg } from "@/components/ui/type-icon";

/** Radio de la zona aproximada, en metros: no se muestra la dirección exacta. */
const ZONE_RADIUS_M = 350;

export function pinIcon(type: ListingType) {
  return L.divIcon({
    className: "daloop-pin",
    html: `<span class="pin pin--${type}">${typeIconSvg(type)}</span>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });
}

export default function ListingMiniMap({
  latitude,
  longitude,
  type,
  label,
}: {
  latitude: number;
  longitude: number;
  type: ListingType;
  label: string;
}) {
  return (
    <SafeMap
      center={[latitude, longitude]}
      zoom={15}
      className="h-44 w-full"
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Circle
        center={[latitude, longitude]}
        radius={ZONE_RADIUS_M}
        pathOptions={{ weight: 2, dashArray: "4 6", fillOpacity: 0.12, className: `zone-${type}` }}
      />
      <Marker position={[latitude, longitude]} icon={pinIcon(type)} title={label} />
    </SafeMap>
  );
}
