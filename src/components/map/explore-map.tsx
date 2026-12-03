"use client";

import { DEFAULT_MAP_CENTER } from "@/lib/constants";
import { distanceKm } from "@/lib/geo";
import type { Listing, ListingType } from "@/lib/types";
import L from "leaflet";
import { MarkerClusterGroup } from "leaflet.markercluster";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, type RefObject } from "react";
import { TileLayer, useMap } from "react-leaflet";
import { SafeMap } from "@/components/map/safe-map";

const PIN_COLOR: Record<ListingType, string> = {
  regalo: "#18794c",
  trueque: "#c2410c",
  prestamo: "#1d4ed8",
};

export type MapBounds = {
  north: number;
  south: number;
  east: number;
  west: number;
};

export type ExploreMapHandle = {
  locate: () => void;
  getBounds: () => MapBounds | null;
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

function MapBridge({
  listings,
  fitKey,
  mapHandle: mapHandleRef,
  onUserMove,
  onLocateDenied,
}: {
  listings: Listing[];
  fitKey: string;
  mapHandle: RefObject<ExploreMapHandle | null>;
  onUserMove: () => void;
  onLocateDenied: () => void;
}) {
  const map = useMap();
  const listingsRef = useRef(listings);
  const onUserMoveRef = useRef(onUserMove);
  const onLocateDeniedRef = useRef(onLocateDenied);
  const ignoreMove = useRef(true);
  const markerRef = useRef<L.CircleMarker | null>(null);

  useEffect(() => {
    listingsRef.current = listings;
  }, [listings]);

  useEffect(() => {
    onUserMoveRef.current = onUserMove;
    onLocateDeniedRef.current = onLocateDenied;
  }, [onUserMove, onLocateDenied]);

  useEffect(() => {
    let cancelled = false;

    function mapAlive() {
      if (cancelled) return false;
      try {
        const container = map.getContainer();
        return Boolean(container?.isConnected && map.getPane("overlayPane"));
      } catch {
        return false;
      }
    }

    function placeMarker(latitude: number, longitude: number) {
      if (!mapAlive()) return;
      const marker = markerRef.current;
      if (marker) {
        marker.setLatLng([latitude, longitude]);
        return;
      }
      const created = L.circleMarker([latitude, longitude], {
        radius: 8,
        color: "#1b6b4a",
        weight: 3,
        fillColor: "#ffffff",
        fillOpacity: 1,
      });
      created.bindTooltip("Tú estás aquí");
      if (!mapAlive()) return;
      created.addTo(map);
      markerRef.current = created;
    }

    function quietMove(latitude: number, longitude: number, zoom: number) {
      if (!mapAlive()) return;
      ignoreMove.current = true;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      map.setView([latitude, longitude], zoom, { animate: !reduceMotion });
      window.setTimeout(() => {
        ignoreMove.current = false;
      }, 450);
    }

    mapHandleRef.current = {
      getBounds() {
        const bounds = map.getBounds();
        return {
          north: bounds.getNorth(),
          south: bounds.getSouth(),
          east: bounds.getEast(),
          west: bounds.getWest(),
        };
      },
      locate() {
        if (!navigator.geolocation) {
          onLocateDeniedRef.current();
          return;
        }
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            placeMarker(latitude, longitude);
            quietMove(latitude, longitude, 15);
          },
          () => onLocateDeniedRef.current(),
          { enableHighAccuracy: true, timeout: 8000, maximumAge: 60_000 },
        );
      },
    };

    const onDragEnd = () => {
      if (!ignoreMove.current) onUserMoveRef.current();
    };
    let zoomFromUser = false;
    const onZoomStart = (event: L.LeafletEvent) => {
      if ((event as L.LeafletEvent & { originalEvent?: Event }).originalEvent) zoomFromUser = true;
    };
    const onZoomEnd = () => {
      if (zoomFromUser && !ignoreMove.current) onUserMoveRef.current();
      zoomFromUser = false;
    };

    const container = map.getContainer();
    const markZoom = (event: Event) => {
      const target = event.target;
      if (event.type === "wheel" || (target instanceof Element && target.closest(".leaflet-control-zoom"))) {
        zoomFromUser = true;
      }
    };
    container.addEventListener("wheel", markZoom, { capture: true, passive: true });
    container.addEventListener("pointerdown", markZoom, { capture: true });

    map.on("dragend", onDragEnd);
    map.on("zoomstart", onZoomStart);
    map.on("zoomend", onZoomEnd);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const here = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          placeMarker(here.latitude, here.longitude);
          if (distanceKm(DEFAULT_MAP_CENTER, here) <= 40) quietMove(here.latitude, here.longitude, 14);
        },
        () => {},
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 60_000 },
      );
    }

    return () => {
      cancelled = true;
      container.removeEventListener("wheel", markZoom, { capture: true });
      container.removeEventListener("pointerdown", markZoom, { capture: true });
      map.off("dragend", onDragEnd);
      map.off("zoomstart", onZoomStart);
      map.off("zoomend", onZoomEnd);
      mapHandleRef.current = null;
      if (markerRef.current) {
        try {
          map.removeLayer(markerRef.current);
        } catch {
          // El mapa ya se cerró.
        }
        markerRef.current = null;
      }
    };
  }, [map, mapHandleRef]);

  useEffect(() => {
    ignoreMove.current = true;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const current = listingsRef.current;
    if (current.length === 1) {
      const only = current[0];
      map.setView([only.latitude, only.longitude], 14, { animate: !reduceMotion });
    } else if (current.length > 1) {
      const bounds = L.latLngBounds(current.map((listing) => [listing.latitude, listing.longitude]));
      map.fitBounds(bounds.pad(0.18), { maxZoom: 13, animate: !reduceMotion });
    } else {
      map.setView([DEFAULT_MAP_CENTER.latitude, DEFAULT_MAP_CENTER.longitude], DEFAULT_MAP_CENTER.zoom, {
        animate: false,
      });
    }
    const timer = window.setTimeout(() => {
      ignoreMove.current = false;
    }, 450);
    return () => window.clearTimeout(timer);
  }, [fitKey, map]);

  return null;
}

export default function ExploreMap({
  listings,
  selectedId,
  onSelect,
  fitKey,
  mapHandle,
  onUserMove,
  onLocateDenied,
}: {
  listings: Listing[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  fitKey: string;
  mapHandle: RefObject<ExploreMapHandle | null>;
  onUserMove: () => void;
  onLocateDenied: () => void;
}) {
  return (
    <SafeMap
      center={[DEFAULT_MAP_CENTER.latitude, DEFAULT_MAP_CENTER.longitude]}
      zoom={DEFAULT_MAP_CENTER.zoom}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ListingMarkers listings={listings} selectedId={selectedId} onSelect={onSelect} />
      <MapBridge
        listings={listings}
        fitKey={fitKey}
        mapHandle={mapHandle}
        onUserMove={onUserMove}
        onLocateDenied={onLocateDenied}
      />
    </SafeMap>
  );
}
