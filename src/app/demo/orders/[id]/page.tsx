"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDemoStore } from "@/features/demo/context/demo-store";
import { formatUzs } from "@/features/dashboard/utils/format";
import { orderStatusLabels } from "@/i18n/orders";

export default function DemoOrderDetailPage() {
  const params = useParams<{ id: string }>();
  const { orders, updateDemoOrderStatus } = useDemoStore();
  const order = orders.find((o) => o.id === params.id);

  if (!order) {
    return (
      <div className="space-y-4">
        <Link href="/demo/orders" className="text-sm font-bold text-[#063D32]">
          ← Buyurtmalarga qaytish
        </Link>
        <Card className="p-6">Buyurtma topilmadi.</Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        href="/demo/orders"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32]"
      >
        <ArrowLeft className="h-4 w-4" />
        Demo buyurtmalarga qaytish
      </Link>
      <Card className="p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-extrabold font-mono text-[#063D32]">
            {order.orderNumber}
          </h1>
          <Badge variant="default">{orderStatusLabels.uz[order.status]}</Badge>
        </div>
        <p className="text-sm text-[#5B6B65]">
          Mijoz: <strong className="text-[#102820]">{order.customerName}</strong>
        </p>
        <p className="text-sm text-[#5B6B65]">
          Xizmat: <strong className="text-[#102820]">{order.serviceSummary}</strong>
        </p>
        <p className="text-base font-extrabold text-[#063D32]">
          Jami: {formatUzs(order.totalAmount)}
        </p>

        <div className="flex flex-wrap gap-2 border-t border-[#F1FAF7] pt-4">
          {(["confirmed", "cleaning", "ready", "delivered"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => updateDemoOrderStatus(order.id, st)}
              className="rounded-full border border-[#DDEEE8] bg-[#F8FFFD] px-3 py-1.5 text-xs font-bold text-[#063D32] hover:border-[#24CFC8] cursor-pointer"
            >
              {orderStatusLabels.uz[st]}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
