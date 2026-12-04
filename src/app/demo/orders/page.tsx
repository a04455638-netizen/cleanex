"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { useDemoStore } from "@/features/demo/context/demo-store";
import { formatUzs, formatTashkentDate } from "@/features/dashboard/utils/format";
import { orderStatusLabels } from "@/i18n/orders";

export default function DemoOrdersPage() {
  const { orders } = useDemoStore();
  const [search, setSearch] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return orders.slice(0, 25);
    return orders
      .filter(
        (o) =>
          o.orderNumber.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q)
      )
      .slice(0, 25);
  }, [orders, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#063D32]">Demo Buyurtmalar ({orders.length})</h1>
          <p className="mt-1 text-sm text-[#5B6B65]">
            Barcha buyurtmalar brauzer sessiyasida saqlanadi.
          </p>
        </div>
        <Link
          href="/demo/orders/new"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#38E0C4] px-5 text-sm font-semibold text-[#063D32]"
        >
          <Plus className="h-4 w-4" />
          Yangi buyurtma
        </Link>
      </div>

      <Card className="p-4">
        <div className="relative max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#768881]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buyurtma raqami yoki mijoz..."
            className="h-10 w-full rounded-xl border border-[#DDEEE8] bg-[#F8FFFD] pl-9 pr-3 text-sm"
          />
        </div>
      </Card>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Raqam</TableHead>
            <TableHead>Mijoz</TableHead>
            <TableHead>Xizmat</TableHead>
            <TableHead>Sana</TableHead>
            <TableHead>Holati</TableHead>
            <TableHead>Summa</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((o) => (
            <TableRow key={o.id}>
              <TableCell className="font-mono font-bold text-[#063D32]">
                <Link href={`/demo/orders/${o.id}`} className="hover:underline">
                  {o.orderNumber}
                </Link>
              </TableCell>
              <TableCell>{o.customerName}</TableCell>
              <TableCell>{o.serviceSummary}</TableCell>
              <TableCell>{formatTashkentDate(o.createdAt)}</TableCell>
              <TableCell>
                <Badge variant="default">{orderStatusLabels.uz[o.status]}</Badge>
              </TableCell>
              <TableCell className="font-bold">{formatUzs(o.totalAmount)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
