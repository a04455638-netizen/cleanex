"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { KpiGrid } from "@/features/dashboard/components/kpi-grid";
import { RevenueChart } from "@/features/dashboard/components/revenue-chart";
import { RecentOrdersTable } from "@/features/dashboard/components/recent-orders-table";
import { useDemoStore } from "@/features/demo/context/demo-store";
import { DEMO_REVENUE_SERIES } from "@/features/demo/data/fixtures";

export default function DemoDashboardPage() {
  const { orders, customers, payments, expenses } = useDemoStore();

  const totalOrders = orders.length;
  const newOrders = orders.filter((o) => o.status === "new").length;
  const completedOrders = orders.filter((o) => o.status === "delivered").length;
  const inProgressOrders = totalOrders - newOrders - completedOrders;
  const receivedPaymentsUzs = payments.reduce((s, p) => s + p.amount, 0);
  const expensesUzs = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#063D32] sm:text-3xl">
            CLEANIX Demo Company
          </h1>
          <p className="mt-1 text-sm text-[#5B6B65]">
            Investor taqdimoti uchun interaktiv boshqaruv paneli (Namuna ma&apos;lumotlar).
          </p>
        </div>
        <Link
          href="/demo/orders/new"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#38E0C4] px-5 text-sm font-semibold text-[#063D32] hover:bg-[#2BCBB0]"
        >
          <Plus className="h-4 w-4" />
          Yangi demo buyurtma
        </Link>
      </div>

      <KpiGrid
        canViewFinance
        kpis={{
          totalOrders,
          newOrders,
          inProgressOrders,
          completedOrders,
          totalCustomers: customers.length,
          receivedPaymentsUzs,
          expensesUzs,
          netCashResultUzs: receivedPaymentsUzs - expensesUzs,
        }}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <RevenueChart data={DEMO_REVENUE_SERIES} />
        </div>
        <div className="lg:col-span-6">
          <RecentOrdersTable
            rows={orders.slice(0, 5).map((o) => ({
              id: o.id,
              orderNumber: o.orderNumber,
              customerName: o.customerName,
              serviceName: o.serviceSummary,
              createdAt: o.createdAt,
              status: o.status,
              paymentStatus: o.paymentStatus,
              totalAmountUzs: o.totalAmount,
            }))}
          />
        </div>
      </div>
    </div>
  );
}
