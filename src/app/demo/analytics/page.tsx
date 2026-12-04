"use client";

import { RevenueChart } from "@/features/dashboard/components/revenue-chart";
import { DEMO_REVENUE_SERIES } from "@/features/demo/data/fixtures";

export default function DemoAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#063D32]">Demo Analitika</h1>
        <p className="mt-1 text-sm text-[#5B6B65]">
          Kunlik pul oqimi va xizmatlar dinamikasi (Namuna).
        </p>
      </div>
      <RevenueChart data={DEMO_REVENUE_SERIES} />
    </div>
  );
}
