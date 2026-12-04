import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function NewServicePage() {
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={activeCompany?.role ?? "company_owner"}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <div className="mx-auto max-w-2xl space-y-6">
        <Link
          href="/dashboard/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Xizmatlarga qaytish
        </Link>

        <Card className="p-6 sm:p-8 space-y-5">
          <h1 className="text-2xl font-extrabold text-[#063D32]">Yangi xizmat yaratish</h1>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Xizmat nomi" placeholder="Masalan: Gilam yuvish (Standart)" />
            <Select
              label="O'lchov birligi"
              options={[
                { value: "sqm", label: "Kvadrat metr (m²)" },
                { value: "linear_m", label: "Pogon metr (m)" },
                { value: "kg", label: "Kilogramm (kg)" },
                { value: "item", label: "Dona" },
                { value: "hour", label: "Soat" },
                { value: "fixed", label: "Qat'iy narx" },
              ]}
            />
            <Input label="Asosiy narx (UZS)" type="number" placeholder="20000" />
            <Input label="Minimal buyurtma miqdori (ixtiyoriy)" type="number" placeholder="0" />
          </div>
          <p className="text-xs text-[#5B6B65]">
            Xizmatlarni bazaga saqlash Supabase migratsiyalari (Phase 06 + 10) ulangandan so&apos;ng faollashadi.
          </p>
          <Button disabled>Saqlash (Supabase ulanishi kutilmoqda)</Button>
        </Card>
      </div>
    </DashboardShell>
  );
}
