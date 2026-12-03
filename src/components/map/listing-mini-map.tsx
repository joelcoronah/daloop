"use client";

import type { ListingType } from "@/lib/types";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Marker, TileLayer } from "react-leaflet";
import { SafeMap } from "@/components/map/safe-map";

const PIN_COLOR: Record<ListingType, string> = {
  regalo: "#18794c",
  trueque: "#c2410c",
  prestamo: "#1d4ed8",
};

function pinIcon(type: ListingType) {
  const color = PIN_COLOR[type];
  return L.divIcon({
    className: "daloop-pin",
    html: `<span style="display:block;width:22px;height:22px;border-radius:999px;background:${color};border:2px solid #fff;box-shadow:0 1px 4px rgba(28,25,23,.35)"></span>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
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
      attributionControl={false}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[latitude, longitude]} icon={pinIcon(type)} title={label} />
    </SafeMap>
  );
}
