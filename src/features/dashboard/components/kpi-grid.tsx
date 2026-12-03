import * as React from "react";
import {
  ClipboardList,
  Sparkles,
  Clock,
  CheckCircle2,
  Users,
  Wallet,
  Receipt,
  TrendingUp,
} from "lucide-react";
import { StatsCard } from "@/components/ui/card";
import { formatUzs } from "../utils/format";
import type { DashboardKpis } from "../types";

export function KpiGrid({
  kpis,
  canViewFinance,
}: {
  kpis: DashboardKpis;
  canViewFinance: boolean;
}) {
  const operationalCards = [
    {
      label: "Jami buyurtmalar",
      value: String(kpis.totalOrders),
      icon: <ClipboardList className="h-5 w-5" />,
    },
    {
      label: "Yangi buyurtmalar",
      value: String(kpis.newOrders),
      icon: <Sparkles className="h-5 w-5" />,
    },
    {
      label: "Jarayondagi buyurtmalar",
      value: String(kpis.inProgressOrders),
      icon: <Clock className="h-5 w-5" />,
    },
    {
      label: "Yakunlangan buyurtmalar",
      value: String(kpis.completedOrders),
      icon: <CheckCircle2 className="h-5 w-5" />,
    },
    {
      label: "Jami mijozlar",
      value: String(kpis.totalCustomers),
      icon: <Users className="h-5 w-5" />,
    },
  ];

  const financeCards = canViewFinance
    ? [
        {
          label: "Olingan to'lovlar",
          value: formatUzs(kpis.receivedPaymentsUzs),
          icon: <Wallet className="h-5 w-5" />,
        },
        {
          label: "Xarajatlar",
          value: formatUzs(kpis.expensesUzs),
          icon: <Receipt className="h-5 w-5" />,
        },
        {
          label: "Sof natija",
          value: formatUzs(kpis.netCashResultUzs),
          icon: <TrendingUp className="h-5 w-5" />,
        },
      ]
    : [];

  const allCards = [...operationalCards, ...financeCards];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {allCards.map((c) => (
        <StatsCard key={c.label} label={c.label} value={c.value} icon={c.icon} />
      ))}
    </div>
  );
}
