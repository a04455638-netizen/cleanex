"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/states";

export const LogisticsMap = dynamic(
  () => import("./leaflet-map").then((mod) => mod.LeafletMap),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[380px] w-full rounded-2xl" />,
  }
);
