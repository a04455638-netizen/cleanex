"use client";

import * as React from "react";
import { Wallet, Receipt, TrendingUp } from "lucide-react";
import { StatsCard, Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RevenueChart } from "@/features/dashboard/components/revenue-chart";
import { useDemoStore } from "@/features/demo/context/demo-store";
import { DEMO_REVENUE_SERIES } from "@/features/demo/data/fixtures";
import { formatUzs } from "@/features/dashboard/utils/format";

export default function DemoFinancePage() {
  const { payments, expenses, addDemoPayment } = useDemoStore();
  const [amount, setAmount] = React.useState("250000");

  const totalPayments = payments.reduce((s, p) => s + p.amount, 0);
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#063D32]">Demo Moliya</h1>
        <p className="mt-1 text-sm text-[#5B6B65]">
          Namunaviy to&apos;lovlar, xarajatlar va sof pul oqimi.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatsCard label="Jami pul tushumi" value={formatUzs(totalPayments)} icon={<Wallet className="h-5 w-5" />} />
        <StatsCard label="Jami xarajatlar" value={formatUzs(totalExpenses)} icon={<Receipt className="h-5 w-5" />} />
        <StatsCard label="Sof pul oqimi" value={formatUzs(totalPayments - totalExpenses)} icon={<TrendingUp className="h-5 w-5" />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <RevenueChart data={DEMO_REVENUE_SERIES} />
        </div>
        <Card className="lg:col-span-4 p-6 space-y-4">
          <h2 className="text-base font-bold text-[#063D32]">Tezkor demo to&apos;lov</h2>
          <Input
            label="Summa (UZS)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <Button
            className="w-full"
            onClick={() =>
              addDemoPayment({
                orderNumber: "CL-01500",
                customerName: "Demo Mijoz",
                amount: Number(amount) || 250000,
                method: "click",
              })
            }
          >
            Demo to&apos;lov qo&apos;shish
          </Button>
        </Card>
      </div>
    </div>
  );
}
