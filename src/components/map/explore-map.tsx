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
import { typeIconSvg } from "@/components/ui/type-icon";

import type { MapBounds } from "@/lib/types";

export type { MapBounds };

export type MapView = {
  latitude: number;
  longitude: number;
  zoom: number;
};

export type ExploreMapHandle = {
  locate: () => void;
  /** Centra el mapa en una vista concreta (por ejemplo, la región elegida). */
  showView: (view: MapView) => void;
};

/** Tiempo sin movimiento del mapa antes de avisar la zona visible. */
const VIEWPORT_SETTLE_MS = 500;

function readBounds(map: L.Map): MapBounds {
  const bounds = map.getBounds();
  return {
    north: bounds.getNorth(),
    south: bounds.getSouth(),
    east: bounds.getEast(),
    west: bounds.getWest(),
  };
}

function pinIcon(type: ListingType, selected: boolean) {
  const size = 34;
  return L.divIcon({
    className: "daloop-pin",
    html: `<span class="pin pin--${type}${selected ? " pin--selected" : ""}">${typeIconSvg(type)}</span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

function clusterIcon(count: number) {
  const large = count >= 10;
  const size = large ? 52 : 42;
  return L.divIcon({
    className: "daloop-cluster",
    html: `<span class="cluster${large ? " cluster--lg" : ""}">${count}</span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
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
  regionView,
  onViewportSettled,
  onLocateDenied,
}: {
  listings: Listing[];
  fitKey: string;
  regionView: MapView | null;
  mapHandle: RefObject<ExploreMapHandle | null>;
  onViewportSettled: (bounds: MapBounds) => void;
  onLocateDenied: () => void;
}) {
  const map = useMap();
  const listingsRef = useRef(listings);
  const onViewportSettledRef = useRef(onViewportSettled);
  const onLocateDeniedRef = useRef(onLocateDenied);
  const markerRef = useRef<L.CircleMarker | null>(null);
  const regionViewRef = useRef(regionView);

  useEffect(() => {
    regionViewRef.current = regionView;
  }, [regionView]);

  useEffect(() => {
    listingsRef.current = listings;
  }, [listings]);

  useEffect(() => {
    onViewportSettledRef.current = onViewportSettled;
    onLocateDeniedRef.current = onLocateDenied;
  }, [onViewportSettled, onLocateDenied]);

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
        className: "user-location",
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
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      map.setView([latitude, longitude], zoom, { animate: !reduceMotion });
    }

    function moveTo(view: MapView) {
      quietMove(view.latitude, view.longitude, view.zoom);
    }

    mapHandleRef.current = {
      showView: moveTo,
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

    let settleTimer = 0;
    const onMoveEnd = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        if (mapAlive()) onViewportSettledRef.current(readBounds(map));
      }, VIEWPORT_SETTLE_MS);
    };
    map.on("moveend", onMoveEnd);
    // La carga inicial del mapa no siempre dispara moveend: avisar la zona visible una vez.
    onMoveEnd();

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const here = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          placeMarker(here.latitude, here.longitude);
          // Con una región elegida, el mapa se queda en esa región.
          if (!regionViewRef.current && distanceKm(DEFAULT_MAP_CENTER, here) <= 40) {
            quietMove(here.latitude, here.longitude, 14);
          }
        },
        () => {},
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 60_000 },
      );
    }

    return () => {
      cancelled = true;
      window.clearTimeout(settleTimer);
      map.off("moveend", onMoveEnd);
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
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const region = regionViewRef.current;
    if (region) {
      map.setView([region.latitude, region.longitude], region.zoom, { animate: !reduceMotion });
      return;
    }
    const current = listingsRef.current;
    if (current.length === 1) {
      const only = current[0];
      map.setView([only.latitude, only.longitude], 14, { animate: !reduceMotion });
    } else if (current.length > 1) {
      const bounds = L.latLngBounds(current.map((listing) => [listing.latitude, listing.longitude]));
      map.fitBounds(bounds.pad(0.18), { maxZoom: 13, animate: !reduceMotion });
    }
    // Sin resultados: no mover el mapa, para no sacar al usuario de la zona que está mirando.
  }, [fitKey, map]);

  useEffect(() => {
    if (!regionView) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map.setView([regionView.latitude, regionView.longitude], regionView.zoom, { animate: !reduceMotion });
  }, [regionView, map]);

  return null;
}

export default function ExploreMap({
  listings,
  selectedId,
  onSelect,
  fitKey,
  mapHandle,
  regionView = null,
  onViewportSettled,
  onLocateDenied,
}: {
  listings: Listing[];
  selectedId: string | null;
  regionView?: MapView | null;
  onSelect: (id: string) => void;
  fitKey: string;
  mapHandle: RefObject<ExploreMapHandle | null>;
  onViewportSettled: (bounds: MapBounds) => void;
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
        regionView={regionView}
        onViewportSettled={onViewportSettled}
        onLocateDenied={onLocateDenied}
      />
    </SafeMap>
  );
}
