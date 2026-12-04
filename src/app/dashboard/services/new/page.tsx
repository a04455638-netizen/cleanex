"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { createServiceAction } from "@/features/pricing/actions/service-actions";

export default function NewServicePage() {
  const router = useRouter();
  const [name, setName] = React.useState("");
  const [unit, setUnit] = React.useState<"sqm" | "linear_m" | "kg" | "item" | "hour" | "fixed">("sqm");
  const [unitPrice, setUnitPrice] = React.useState("20000");
  const [minOrderAmount, setMinOrderAmount] = React.useState("0");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await createServiceAction({
      name,
      unit,
      unitPrice: Number(unitPrice) || 0,
      minOrderAmount: Number(minOrderAmount) || 0,
    });
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? "Xizmatni saqlashda xatolik yuz berdi.");
      return;
    }
    router.push("/dashboard/services");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F8FFFD] px-4 py-8 text-[#102820]">
      <div className="mx-auto max-w-2xl space-y-6">
        <Link
          href="/dashboard/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Xizmatlarga qaytish
        </Link>

        <Card className="p-6 sm:p-8">
          <h1 className="text-2xl font-extrabold text-[#063D32]">Yangi xizmat yaratish</h1>
          <form onSubmit={handleSubmit} className="mt-5 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Xizmat nomi"
                placeholder="Masalan: Gilam yuvish (Standart)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Select
                label="O'lchov birligi"
                value={unit}
                onChange={(e) => setUnit(e.target.value as typeof unit)}
                options={[
                  { value: "sqm", label: "Kvadrat metr (m²)" },
                  { value: "linear_m", label: "Pogon metr (m)" },
                  { value: "kg", label: "Kilogramm (kg)" },
                  { value: "item", label: "Dona" },
                  { value: "hour", label: "Soat" },
                  { value: "fixed", label: "Qat'iy narx" },
                ]}
              />
              <Input
                label="Asosiy narx (UZS)"
                type="number"
                min={0}
                value={unitPrice}
                onChange={(e) => setUnitPrice(e.target.value)}
                required
              />
              <Input
                label="Minimal buyurtma summasi (ixtiyoriy)"
                type="number"
                min={0}
                value={minOrderAmount}
                onChange={(e) => setMinOrderAmount(e.target.value)}
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]"
              >
                {error}
              </div>
            )}

            <Button type="submit" loading={loading}>
              Xizmatni saqlash
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
