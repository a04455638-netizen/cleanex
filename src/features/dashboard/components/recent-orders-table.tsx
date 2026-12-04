"use client";

import * as React from "react";
import { ClipboardList, ArrowUpDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { formatUzs, formatTashkentDate } from "../utils/format";
import { orderStatusLabels } from "@/i18n/orders";
import type { OrderStatus } from "@/features/orders/types";
import type { RecentOrderRow } from "../types";

export function RecentOrdersTable({ rows }: { rows: RecentOrderRow[] }) {
  const [sortAsc, setSortAsc] = React.useState(false);

  const sortedRows = React.useMemo(() => {
    return [...rows].sort((a, b) =>
      sortAsc
        ? a.totalAmountUzs - b.totalAmountUzs
        : b.totalAmountUzs - a.totalAmountUzs
    );
  }, [rows, sortAsc]);

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-[#063D32]">So&apos;nggi buyurtmalar</h3>
        {rows.length > 0 && (
          <button
            type="button"
            onClick={() => setSortAsc((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B6B65] hover:text-[#063D32] cursor-pointer"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            <span>Summa bo&apos;yicha</span>
          </button>
        )}
      </div>

      {sortedRows.length === 0 ? (
        <div className="mt-4">
          <EmptyState
            icon={<ClipboardList className="h-6 w-6" />}
            title="Hozircha buyurtmalar yo'q"
            description="Kompaniyangizda birinchi buyurtma yaratilgandan so'ng u shu yerda ko'rinadi."
          />
        </div>
      ) : (
        <div className="mt-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Buyurtma raqami</TableHead>
                <TableHead>Mijoz</TableHead>
                <TableHead>Xizmat</TableHead>
                <TableHead>Sana</TableHead>
                <TableHead>Holati</TableHead>
                <TableHead>Jami summa</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedRows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono font-semibold">
                    {row.orderNumber}
                  </TableCell>
                  <TableCell>{row.customerName}</TableCell>
                  <TableCell>{row.serviceName}</TableCell>
                  <TableCell>{formatTashkentDate(row.createdAt)}</TableCell>
                  <TableCell>
                    <Badge variant="default">
                      {orderStatusLabels.uz[row.status as OrderStatus] ?? row.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-semibold">
                    {formatUzs(row.totalAmountUzs)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </Card>
  );
}
