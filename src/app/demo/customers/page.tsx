"use client";

import * as React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { useDemoStore } from "@/features/demo/context/demo-store";
import { formatUzs } from "@/features/dashboard/utils/format";

export default function DemoCustomersPage() {
  const { customers } = useDemoStore();
  const [search, setSearch] = React.useState("");

  const filtered = customers
    .filter((c) => c.fullName.toLowerCase().includes(search.trim().toLowerCase()))
    .slice(0, 25);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#063D32]">
          Demo Mijozlar ({customers.length})
        </h1>
        <p className="mt-1 text-sm text-[#5B6B65]">
          Fictional CRM ma&apos;lumotlari — real mijoz ma&apos;lumotlari emas.
        </p>
      </div>

      <Card className="p-4">
        <div className="relative max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#768881]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Mijoz ismi..."
            className="h-10 w-full rounded-xl border border-[#DDEEE8] bg-[#F8FFFD] pl-9 pr-3 text-sm"
          />
        </div>
      </Card>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Ism</TableHead>
            <TableHead>Manzil</TableHead>
            <TableHead>Buyurtmalar</TableHead>
            <TableHead>Jami xarid</TableHead>
            <TableHead>Qarzdorlik</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((c) => (
            <TableRow key={c.id}>
              <TableCell className="font-bold text-[#063D32]">
                <Link href={`/demo/customers/${c.id}`} className="hover:underline">
                  {c.fullName}
                </Link>
              </TableCell>
              <TableCell className="text-[#5B6B65]">{c.address}</TableCell>
              <TableCell>{c.ordersCount}</TableCell>
              <TableCell className="font-semibold">{formatUzs(c.totalSpent)}</TableCell>
              <TableCell className="font-semibold text-[#92400E]">
                {formatUzs(c.outstanding)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
