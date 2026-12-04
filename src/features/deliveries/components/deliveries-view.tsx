"use client";

import * as React from "react";
import { MapPin, Navigation, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogisticsMap } from "./logistics-map";

export function DeliveriesView() {
  const [selectedCoords, setSelectedCoords] = React.useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [gpsError, setGpsError] = React.useState<string | null>(null);

  function handleUseGps() {
    setGpsError(null);
    if (!navigator.geolocation) {
      setGpsError("Brauzeringiz GPS joylashuvni qo'llab-quvvatlamaydi.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setSelectedCoords({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        });
      },
      () => {
        setGpsError("Joylashuvga ruxsat berilmadi.");
      }
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#063D32] sm:text-3xl">
            Yetkazib berish va Xarita
          </h1>
          <p className="mt-1 text-sm text-[#5B6B65]">
            OpenStreetMap (Leaflet) orqali manzil nuqtalarini belgilang va kuryer marshrutini boshqaring.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleUseGps}>
            <Navigation className="h-4 w-4" />
            Mening joylashuvim (GPS)
          </Button>
        </div>
      </div>

      {gpsError && (
        <p className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2 text-xs font-medium text-[#991B1B]">
          {gpsError}
        </p>
      )}

      <Card className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#063D32]">
            <MapPin className="h-4 w-4 text-[#24CFC8]" />
            <span>Toshkent xaritasi (nuqta tanlash uchun xaritani bosing)</span>
          </div>
          <Badge variant="default">OpenStreetMap</Badge>
        </div>

        <LogisticsMap
          selectedCoords={selectedCoords}
          onSelectCoords={(lat, lng) => setSelectedCoords({ lat, lng })}
        />

        {selectedCoords && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD] p-4 text-xs">
            <div>
              <span className="text-[#5B6B65]">Tanlangan koordinatalar: </span>
              <strong className="font-mono text-[#063D32]">
                {selectedCoords.lat}, {selectedCoords.lng}
              </strong>
            </div>
            <a
              href={`https://www.openstreetmap.org/?mlat=${selectedCoords.lat}&mlon=${selectedCoords.lng}#map=16/${selectedCoords.lat}/${selectedCoords.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-[#063D32] hover:text-[#24CFC8]"
            >
              <span>OpenStreetMap&apos;da ochish</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </Card>
    </div>
  );
}
