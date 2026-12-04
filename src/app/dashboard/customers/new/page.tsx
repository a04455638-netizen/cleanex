"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input, PhoneInput } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createCustomerAction } from "@/features/customers/actions/customer-actions";

export default function NewCustomerPage() {
  const router = useRouter();
  const [fullName, setFullName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await createCustomerAction({ fullName, phone, address, notes });
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? "Mijozni saqlashda xatolik.");
      return;
    }
    router.push("/dashboard/customers");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F8FFFD] px-4 py-8 text-[#102820]">
      <div className="mx-auto max-w-xl space-y-6">
        <Link
          href="/dashboard/customers"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Mijozlarga qaytish
        </Link>

        <Card className="p-6 sm:p-8">
          <h1 className="text-2xl font-extrabold text-[#063D32]">Yangi mijoz qo&apos;shish</h1>
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <Input
              label="To'liq ism"
              placeholder="Masalan: Dilshod Karimov"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <PhoneInput
              label="Telefon raqami"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <Input
              label="Manzil (ixtiyoriy)"
              placeholder="Toshkent, Chilonzor..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <Input
              label="Izoh (ixtiyoriy)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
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
              Mijozni saqlash
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
