"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import { BarChart3 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import { formatUzs } from "../utils/format";
import type { RevenueSeriesPoint } from "../types";

export function RevenueChart({ data }: { data: RevenueSeriesPoint[] }) {
  if (data.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-base font-bold text-[#063D32]">
          Olingan to&apos;lovlar va Xarajatlar
        </h3>
        <div className="mt-4">
          <EmptyState
            icon={<BarChart3 className="h-6 w-6" />}
            title="Moliyaviy ma'lumotlar hali mavjud emas"
            description="To'lovlar va xarajatlar kiritilgandan so'ng grafik avtomatik shakllanadi."
          />
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-base font-bold text-[#063D32]">
        Olingan to&apos;lovlar va Xarajatlar
      </h3>
      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#DDEEE8" />
            <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#5B6B65" }} />
            <YAxis tick={{ fontSize: 12, fill: "#5B6B65" }} />
            <Tooltip
              formatter={(value) => formatUzs(Number(value ?? 0))}
              contentStyle={{
                borderRadius: "12px",
                borderColor: "#DDEEE8",
                fontSize: "12px",
              }}
            />
            <Legend />
            <Bar dataKey="payments" name="Olingan to'lovlar" fill="#10B981" radius={[6, 6, 0, 0]} />
            <Bar dataKey="expenses" name="Xarajatlar" fill="#38E0C4" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
