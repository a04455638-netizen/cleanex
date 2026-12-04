"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { createPaymentAction } from "@/features/finance/actions/finance-actions";

export default function NewPaymentPage() {
  const router = useRouter();
  const [orderNumber, setOrderNumber] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [method, setMethod] = React.useState<"cash" | "card" | "bank_transfer" | "click" | "payme" | "other">("cash");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await createPaymentAction({
      orderNumber,
      amount: Number(amount) || 0,
      method,
    });
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? "To'lovni saqlashda xatolik.");
      return;
    }
    router.push("/dashboard/finance/payments");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F8FFFD] px-4 py-8 text-[#102820]">
      <div className="mx-auto max-w-xl space-y-6">
        <Link
          href="/dashboard/finance/payments"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          To&apos;lovlarga qaytish
        </Link>
        <Card className="p-6 sm:p-8">
          <h1 className="text-2xl font-extrabold text-[#063D32]">Yangi to&apos;lov qayd etish</h1>
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <Input
              label="Buyurtma raqami"
              placeholder="CL-123456"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              required
            />
            <Input
              label="To'lov summasi (UZS)"
              type="number"
              min={1}
              placeholder="200000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
            <Select
              label="To'lov usuli"
              value={method}
              onChange={(e) => setMethod(e.target.value as typeof method)}
              options={[
                { value: "cash", label: "Naqd pul" },
                { value: "card", label: "Bank kartasi" },
                { value: "bank_transfer", label: "Bank o'tkazmasi" },
                { value: "click", label: "Click" },
                { value: "payme", label: "Payme" },
                { value: "other", label: "Boshqa" },
              ]}
            />
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]"
              >
                {error}
              </div>
            )}
            <Button type="submit" loading={loading}>
              To&apos;lovni saqlash
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
