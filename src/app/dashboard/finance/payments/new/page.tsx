import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function NewPaymentPage() {
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={activeCompany?.role ?? "company_owner"}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <div className="mx-auto max-w-xl space-y-6">
        <Link
          href="/dashboard/finance/payments"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          To&apos;lovlarga qaytish
        </Link>
        <Card className="p-6 sm:p-8 space-y-4">
          <h1 className="text-2xl font-extrabold text-[#063D32]">Yangi to&apos;lov qayd etish</h1>
          <Input label="Buyurtma raqami" placeholder="#CL-00001" />
          <Input label="To'lov summasi (UZS)" type="number" min={1} placeholder="200000" />
          <Select
            label="To'lov usuli"
            options={[
              { value: "cash", label: "Naqd pul" },
              { value: "card", label: "Bank kartasi" },
              { value: "bank_transfer", label: "Bank o'tkazmasi" },
              { value: "click", label: "Click" },
              { value: "payme", label: "Payme" },
              { value: "other", label: "Boshqa" },
            ]}
          />
          <Button disabled>Saqlash (Supabase ulanishi kutilmoqda)</Button>
        </Card>
      </div>
    </DashboardShell>
  );
}
