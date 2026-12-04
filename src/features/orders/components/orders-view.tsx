"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Plus,
  Search,
  LayoutList,
  Kanban,
  ClipboardList,
  Eye,
  Edit,
  Printer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { formatUzs, formatTashkentDate } from "@/features/dashboard/utils/format";
import { orderStatusLabels, paymentStatusLabels } from "@/i18n/orders";
import { ORDER_STATUS_FLOW } from "../utils/workflow";
import type { OrderListItem } from "../types";

export function OrdersView({
  orders,
  stats,
  dataSourceStatus,
}: {
  orders: OrderListItem[];
  stats: {
    total: number;
    newCount: number;
    inProgressCount: number;
    readyCount: number;
    completedCount: number;
  };
  dataSourceStatus: "live" | "unconfigured" | "error";
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [view, setView] = React.useState<"table" | "kanban">("table");
  const [search, setSearch] = React.useState(searchParams.get("q") ?? "");
  const [statusFilter, setStatusFilter] = React.useState(
    searchParams.get("status") ?? "all"
  );

  function applyFilters(nextSearch: string, nextStatus: string) {
    const params = new URLSearchParams();
    if (nextSearch.trim()) params.set("q", nextSearch.trim());
    if (nextStatus !== "all") params.set("status", nextStatus);
    router.push(`/dashboard/orders?${params.toString()}`);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#063D32] sm:text-3xl">
            Buyurtmalar
          </h1>
          <p className="mt-1 text-sm text-[#5B6B65]">
            Barcha buyurtmalaringizni yagona joyda boshqaring.
          </p>
        </div>
        <Link href="/dashboard/orders/new">
          <Button>
            <Plus className="h-4 w-4" />
            Yangi buyurtma
          </Button>
        </Link>
      </div>

      {/* Compact Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          { label: "Jami buyurtmalar", val: stats.total },
          { label: "Yangi", val: stats.newCount },
          { label: "Jarayonda", val: stats.inProgressCount },
          { label: "Tayyor", val: stats.readyCount },
          { label: "Yakunlangan", val: stats.completedCount },
        ].map((s) => (
          <Card key={s.label} className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B65]">
              {s.label}
            </p>
            <p className="mt-1 text-2xl font-extrabold text-[#063D32]">{s.val}</p>
          </Card>
        ))}
      </div>

      {/* Toolbar */}
      <Card className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#768881]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && applyFilters(search, statusFilter)}
                placeholder="Buyurtma raqami..."
                className="h-10 w-full rounded-xl border border-[#DDEEE8] bg-[#F8FFFD] pl-9 pr-3 text-sm text-[#102820] focus:border-[#24CFC8] focus:outline-none"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                applyFilters(search, e.target.value);
              }}
              aria-label="Holat bo'yicha filtr"
              className="h-10 rounded-xl border border-[#DDEEE8] bg-white px-3 text-sm text-[#102820]"
            >
              <option value="all">Barcha holatlar</option>
              {ORDER_STATUS_FLOW.map((st) => (
                <option key={st} value={st}>
                  {orderStatusLabels.uz[st]}
                </option>
              ))}
              <option value="cancelled">{orderStatusLabels.uz.cancelled}</option>
            </select>

            {(search || statusFilter !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("all");
                  router.push("/dashboard/orders");
                }}
              >
                Tozalash
              </Button>
            )}
          </div>

          <div className="inline-flex items-center rounded-full border border-[#DDEEE8] bg-[#F8FFFD] p-1">
            <button
              type="button"
              onClick={() => setView("table")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                view === "table" ? "bg-[#063D32] text-white" : "text-[#5B6B65]"
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" />
              Jadval
            </button>
            <button
              type="button"
              onClick={() => setView("kanban")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                view === "kanban" ? "bg-[#063D32] text-white" : "text-[#5B6B65]"
              }`}
            >
              <Kanban className="h-3.5 w-3.5" />
              Kanban
            </button>
          </div>
        </div>
      </Card>

      {dataSourceStatus === "unconfigured" && (
        <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-xs font-medium text-[#92400E]">
          Supabase muhit o&apos;zgaruvchilari (.env.local) hali sozlanmagan. Haqiqiy buyurtmalar
          bazaga ulangandan so&apos;ng ko&apos;rinadi.
        </div>
      )}

      {/* Content */}
      {orders.length === 0 ? (
        <EmptyState
          icon={<ClipboardList className="h-6 w-6" />}
          title="Buyurtmalar topilmadi"
          description="Yangi buyurtma yaratish uchun yuqoridagi '+ Yangi buyurtma' tugmasini bosing."
          action={
            <Link href="/dashboard/orders/new">
              <Button size="sm">+ Yangi buyurtma</Button>
            </Link>
          }
        />
      ) : view === "table" ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Buyurtma raqami</TableHead>
              <TableHead>Mijoz</TableHead>
              <TableHead>Telefon</TableHead>
              <TableHead>Sana</TableHead>
              <TableHead>Holati</TableHead>
              <TableHead>To&apos;lov</TableHead>
              <TableHead>Jami summa</TableHead>
              <TableHead>Amallar</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-mono font-bold text-[#063D32]">
                  <Link href={`/dashboard/orders/${order.id}`} className="hover:underline">
                    {order.orderNumber}
                  </Link>
                </TableCell>
                <TableCell className="font-medium">{order.customerName}</TableCell>
                <TableCell className="text-[#5B6B65]">{order.customerPhone}</TableCell>
                <TableCell>{formatTashkentDate(order.createdAt)}</TableCell>
                <TableCell>
                  <Badge variant="default">{orderStatusLabels.uz[order.status]}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">
                    {paymentStatusLabels.uz[order.paymentStatus]}
                  </Badge>
                </TableCell>
                <TableCell className="font-bold">
                  {formatUzs(order.totalAmount)}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <Link
                      href={`/dashboard/orders/${order.id}`}
                      aria-label="Ko'rish"
                      className="rounded-lg p-1.5 text-[#5B6B65] hover:bg-[#E9FBF6] hover:text-[#063D32]"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/dashboard/orders/${order.id}/edit`}
                      aria-label="Tahrirlash"
                      className="rounded-lg p-1.5 text-[#5B6B65] hover:bg-[#E9FBF6] hover:text-[#063D32]"
                    >
                      <Edit className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/dashboard/orders/${order.id}?print=1`}
                      aria-label="Chop etish"
                      className="rounded-lg p-1.5 text-[#5B6B65] hover:bg-[#E9FBF6] hover:text-[#063D32]"
                    >
                      <Printer className="h-4 w-4" />
                    </Link>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {ORDER_STATUS_FLOW.map((colStatus) => {
            const colOrders = orders.filter((o) => o.status === colStatus);
            return (
              <div
                key={colStatus}
                className="w-72 shrink-0 rounded-2xl border border-[#DDEEE8] bg-white p-3"
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-[#063D32]">
                    {orderStatusLabels.uz[colStatus]}
                  </span>
                  <Badge variant="default">{colOrders.length}</Badge>
                </div>
                <div className="space-y-2.5">
                  {colOrders.map((o) => (
                    <Link
                      key={o.id}
                      href={`/dashboard/orders/${o.id}`}
                      className="block rounded-xl border border-[#DDEEE8] bg-[#F8FFFD] p-3 hover:border-[#24CFC8]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-[#063D32]">
                          {o.orderNumber}
                        </span>
                        <span className="text-xs font-bold text-[#102820]">
                          {formatUzs(o.totalAmount)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#102820]">
                        {o.customerName}
                      </p>
                      <p className="text-[11px] text-[#5B6B65]">{o.serviceSummary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
