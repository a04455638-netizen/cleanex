"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useDemoStore } from "@/features/demo/context/demo-store";

export default function DemoNewOrderPage() {
  const router = useRouter();
  const { customers, addDemoOrder } = useDemoStore();
  const [customerName, setCustomerName] = React.useState(
    customers[0]?.fullName ?? "Demo Mijoz"
  );
  const [serviceSummary, setServiceSummary] = React.useState("Gilam yuvish (20 m²)");
  const [totalAmount, setTotalAmount] = React.useState("400000");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    addDemoOrder({
      customerName,
      serviceSummary,
      totalAmount: Number(totalAmount) || 400000,
    });
    router.push("/demo/orders");
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <Link
        href="/demo/orders"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32]"
      >
        <ArrowLeft className="h-4 w-4" />
        Demo buyurtmalarga qaytish
      </Link>
      <Card className="p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold text-[#063D32]">Yangi demo buyurtma</h1>
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <Input
            label="Mijoz ismi"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
          />
          <Select
            label="Xizmat turi"
            value={serviceSummary}
            onChange={(e) => setServiceSummary(e.target.value)}
            options={[
              { value: "Gilam yuvish (20 m²)", label: "Gilam yuvish (20 m²)" },
              { value: "Parda yuvish (8 kg)", label: "Parda yuvish (8 kg)" },
              { value: "Yumshoq mebel (3 o'rinli)", label: "Yumshoq mebel (3 o'rinli)" },
            ]}
          />
          <Input
            label="Summa (UZS)"
            type="number"
            min={1000}
            value={totalAmount}
            onChange={(e) => setTotalAmount(e.target.value)}
            required
          />
          <Button type="submit" className="w-full" size="lg">
            Demo buyurtmani yaratish
          </Button>
        </form>
      </Card>
    </div>
  );
}
