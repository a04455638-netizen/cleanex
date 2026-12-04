"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createExpenseAction } from "@/features/finance/actions/finance-actions";

export default function NewExpensePage() {
  const router = useRouter();
  const [title, setTitle] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await createExpenseAction({
      title,
      amount: Number(amount) || 0,
    });
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? "Xarajatni saqlashda xatolik.");
      return;
    }
    router.push("/dashboard/expenses");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F8FFFD] px-4 py-8 text-[#102820]">
      <div className="mx-auto max-w-xl space-y-6">
        <Link
          href="/dashboard/expenses"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Xarajatlarga qaytish
        </Link>
        <Card className="p-6 sm:p-8">
          <h1 className="text-2xl font-extrabold text-[#063D32]">Yangi xarajat qo&apos;shish</h1>
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <Input
              label="Xarajat nomi"
              placeholder="Masalan: Yuvish vositalari xaridi"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <Input
              label="Summa (UZS)"
              type="number"
              min={1}
              placeholder="180000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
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
              Xarajatni saqlash
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
