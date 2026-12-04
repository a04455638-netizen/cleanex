"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LogisticsMap } from "@/features/deliveries/components/logistics-map";
import { useDemoStore } from "@/features/demo/context/demo-store";
import { deliveriesToMarkers } from "@/features/demo/data/fixtures";

export default function DemoDeliveriesPage() {
  const { deliveries } = useDemoStore();
  const markers = deliveriesToMarkers(deliveries);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#063D32]">
          Demo Logistika va Xarita
        </h1>
        <p className="mt-1 text-sm text-[#5B6B65]">
          Toshkent bo&apos;ylab namunaviy olib ketish va yetkazib berish nuqtalari (OpenStreetMap).
        </p>
      </div>

      <Card className="p-4">
        <LogisticsMap markers={markers} />
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {deliveries.map((d) => (
          <Card key={d.id} className="p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#063D32]">
                {d.orderNumber}
              </span>
              <Badge variant="default">{d.status}</Badge>
            </div>
            <p className="text-sm font-bold text-[#102820]">{d.customerName}</p>
            <p className="text-xs text-[#5B6B65]">{d.address}</p>
            <p className="text-xs font-semibold text-[#063D32]">Kuryer: {d.courierName}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
