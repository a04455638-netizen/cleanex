import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Input, PhoneInput } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function NewEmployeePage() {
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
          href="/dashboard/employees"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Xodimlarga qaytish
        </Link>

        <Card className="p-6 sm:p-8 space-y-5">
          <h1 className="text-2xl font-extrabold text-[#063D32]">Yangi xodim qo&apos;shish</h1>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="To'liq ism" placeholder="Masalan: Jasur Toshmatov" />
            <PhoneInput label="Telefon raqami" />
            <Input label="Email manzil (taklif uchun)" type="email" placeholder="jasur@kompaniya.uz" />
            <Input label="Lavozimi" placeholder="Masalan: Gilam yuvish ustasi" />
            <Select
              label="Tizimdagi roli"
              options={[
                { value: "cleaning_employee", label: "Tozalash xodimi" },
                { value: "courier", label: "Kuryer" },
                { value: "operator", label: "Operator" },
                { value: "manager", label: "Menejer" },
              ]}
            />
          </div>
          <p className="text-xs text-[#5B6B65]">
            Xodim yaratilgandan so&apos;ng bir martalik xavfsiz taklif havolasi generatsiya qilinadi.
          </p>
          <Button disabled>Saqlash va taklif yaratish (Supabase ulanishi kutilmoqda)</Button>
        </Card>
      </div>
    </DashboardShell>
  );
}
