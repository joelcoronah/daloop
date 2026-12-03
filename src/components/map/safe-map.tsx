"use client";

import { LeafletContext, createLeafletContext } from "@react-leaflet/core";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function SafeMap({
  center,
  zoom,
  className,
  scrollWheelZoom = true,
  attributionControl = true,
  children,
}: {
  center: [number, number];
  zoom: number;
  className?: string;
  scrollWheelZoom?: boolean;
  attributionControl?: boolean;
  children: ReactNode;
}) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<L.Map | null>(null);
  const latitude = center[0];
  const longitude = center[1];

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;

    const instance = L.map(node, {
      center: [latitude, longitude],
      zoom,
      scrollWheelZoom,
      attributionControl,
    });
    setMap(instance);

    return () => {
      instance.remove();
      setMap(null);
    };
  }, [attributionControl, latitude, longitude, scrollWheelZoom, zoom]);

  return (
    <div ref={nodeRef} className={className}>
      {map ? <LeafletContext value={createLeafletContext(map)}>{children}</LeafletContext> : null}
    </div>
  );
}
