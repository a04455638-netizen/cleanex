"use client";

import * as React from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default Leaflet marker icon paths in Next.js
const defaultIcon = L.divIcon({
  className: "cleanix-map-pin",
  html: `<div style="width:18px;height:18px;border-radius:9999px;background:#063D32;border:3px solid #38E0C4;box-shadow:0 2px 6px rgba(0,0,0,0.3);"></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

export interface MapMarkerItem {
  id: string;
  label: string;
  type: "pickup" | "delivery" | "customer";
  lat: number;
  lng: number;
}

const TASHKENT_CENTER: [number, number] = [41.2995, 69.2401];

function ClickSelector({
  onSelect,
}: {
  onSelect?: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click(e) {
      onSelect?.(
        Number(e.latlng.lat.toFixed(6)),
        Number(e.latlng.lng.toFixed(6))
      );
    },
  });
  return null;
}

export function LeafletMap({
  markers = [],
  selectedCoords,
  onSelectCoords,
}: {
  markers?: MapMarkerItem[];
  selectedCoords?: { lat: number; lng: number } | null;
  onSelectCoords?: (lat: number, lng: number) => void;
}) {
  const tileUrl =
    process.env.NEXT_PUBLIC_MAP_TILE_URL ||
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

  const center: [number, number] = selectedCoords
    ? [selectedCoords.lat, selectedCoords.lng]
    : TASHKENT_CENTER;

  return (
    <div className="h-[380px] w-full overflow-hidden rounded-2xl border border-[#DDEEE8]">
      <MapContainer
        center={center}
        zoom={12}
        scrollWheelZoom
        className="h-full w-full z-10"
      >
        <TileLayer
          url={tileUrl}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <ClickSelector onSelect={onSelectCoords} />

        {markers.map((m) => (
          <Marker key={m.id} position={[m.lat, m.lng]} icon={defaultIcon}>
            <Popup>
              <div className="text-xs">
                <p className="font-bold text-[#063D32]">{m.label}</p>
                <p className="text-[#5B6B65]">{m.type}</p>
              </div>
            </Popup>
          </Marker>
        ))}

        {selectedCoords && (
          <Marker
            position={[selectedCoords.lat, selectedCoords.lng]}
            icon={defaultIcon}
          >
            <Popup>
              <span className="text-xs font-bold">
                Tanlangan nuqta: {selectedCoords.lat}, {selectedCoords.lng}
              </span>
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
