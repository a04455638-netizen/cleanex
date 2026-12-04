"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useDemoStore } from "@/features/demo/context/demo-store";
import { formatUzs } from "@/features/dashboard/utils/format";

export default function DemoCustomerDetailPage() {
  const params = useParams<{ id: string }>();
  const { customers } = useDemoStore();
  const customer = customers.find((c) => c.id === params.id);

  if (!customer) {
    return (
      <div className="space-y-4">
        <Link href="/demo/customers" className="text-sm font-bold text-[#063D32]">
          ← Mijozlarga qaytish
        </Link>
        <Card className="p-6">Mijoz topilmadi.</Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        href="/demo/customers"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32]"
      >
        <ArrowLeft className="h-4 w-4" />
        Demo mijozlarga qaytish
      </Link>
      <Card className="p-6 space-y-2">
        <h1 className="text-2xl font-extrabold text-[#063D32]">{customer.fullName}</h1>
        <p className="text-sm text-[#5B6B65]">Manzil: {customer.address}</p>
        <p className="text-sm text-[#5B6B65]">Buyurtmalar soni: {customer.ordersCount}</p>
        <p className="text-sm font-bold text-[#063D32]">
          Jami xarid: {formatUzs(customer.totalSpent)}
        </p>
      </Card>
    </div>
  );
}
