"use client";

import { DEFAULT_MAP_CENTER } from "@/lib/constants";
import { distanceKm } from "@/lib/geo";
import type { Listing, ListingType } from "@/lib/types";
import L from "leaflet";
import { MarkerClusterGroup } from "leaflet.markercluster";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";

const PIN_COLOR: Record<ListingType, string> = {
  regalo: "#18794c",
  trueque: "#c2410c",
  prestamo: "#1d4ed8",
};

function pinIcon(type: ListingType, selected: boolean) {
  const color = PIN_COLOR[type];
  const size = selected ? 30 : 22;
  return L.divIcon({
    className: "daloop-pin",
    html: `<span style="display:block;width:${size}px;height:${size}px;border-radius:999px;background:${color};border:2px solid #fff;box-shadow:0 0 0 ${selected ? 3 : 0}px ${color},0 1px 4px rgba(28,25,23,.35)"></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

function clusterIcon(count: number) {
  return L.divIcon({
    className: "daloop-cluster",
    html: `<span class="daloop-cluster-dot">${count}</span>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
}

function ListingMarkers({
  listings,
  selectedId,
  onSelect,
}: {
  listings: Listing[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const map = useMap();
  const onSelectRef = useRef(onSelect);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    const group = new MarkerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 48,
      spiderfyOnMaxZoom: true,
      iconCreateFunction(cluster) {
        return clusterIcon(cluster.getChildCount());
      },
    });
    const markers = new Map<string, L.Marker>();

    for (const listing of listings) {
      const marker = L.marker([listing.latitude, listing.longitude], {
        icon: pinIcon(listing.type, false),
        keyboard: true,
        title: `${listing.title}. ${listing.zone}, ${listing.city}`,
      });
      marker.on("click", () => onSelectRef.current(listing.id));
      markers.set(listing.id, marker);
      group.addLayer(marker);
    }

    markersRef.current = markers;
    map.addLayer(group as unknown as L.Layer);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (listings.length === 1) {
      const only = listings[0];
      map.setView([only.latitude, only.longitude], 14, { animate: !reduceMotion });
    } else if (listings.length > 1) {
      const bounds = group.getBounds();
      if (bounds.isValid()) {
        map.fitBounds(bounds.pad(0.18), { maxZoom: 13, animate: !reduceMotion });
      }
    } else {
      map.setView(
        [DEFAULT_MAP_CENTER.latitude, DEFAULT_MAP_CENTER.longitude],
        DEFAULT_MAP_CENTER.zoom,
        { animate: false },
      );
    }

    return () => {
      map.removeLayer(group as unknown as L.Layer);
      markersRef.current = new Map();
    };
  }, [listings, map]);

  useEffect(() => {
    for (const [id, marker] of markersRef.current) {
      const listing = listings.find((item) => item.id === id);
      if (!listing) continue;
      marker.setIcon(pinIcon(listing.type, id === selectedId));
    }
  }, [listings, selectedId]);

  return null;
}

function UserLocation() {
  const map = useMap();

  useEffect(() => {
    if (!navigator.geolocation) return;
    let marker: L.CircleMarker | null = null;
    let cancelled = false;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (cancelled) return;
        const here = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        marker = L.circleMarker([here.latitude, here.longitude], {
          radius: 8,
          color: "#1b6b4a",
          weight: 3,
          fillColor: "#ffffff",
          fillOpacity: 1,
        });
        marker.bindTooltip("Tú estás aquí");
        marker.addTo(map);

        const nearValencia = distanceKm(DEFAULT_MAP_CENTER, here) <= 40;
        if (nearValencia) {
          const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          map.setView([here.latitude, here.longitude], 14, { animate: !reduceMotion });
        }
      },
      () => {
        // Sin permiso, el mapa se queda en Valencia.
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60_000 },
    );

    return () => {
      cancelled = true;
      if (marker) map.removeLayer(marker);
    };
  }, [map]);

  return null;
}

export default function ExploreMap({
  listings,
  selectedId,
  onSelect,
}: {
  listings: Listing[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <MapContainer
      center={[DEFAULT_MAP_CENTER.latitude, DEFAULT_MAP_CENTER.longitude]}
      zoom={DEFAULT_MAP_CENTER.zoom}
      className="h-full w-full"
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ListingMarkers listings={listings} selectedId={selectedId} onSelect={onSelect} />
      <UserLocation />
    </MapContainer>
  );
}
