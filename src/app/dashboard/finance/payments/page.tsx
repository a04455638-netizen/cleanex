import Link from "next/link";
import { ArrowLeft, Plus, Wallet } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function PaymentsPage() {
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={activeCompany?.role ?? "company_owner"}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <div className="space-y-6">
        <Link
          href="/dashboard/finance"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Moliyaga qaytish
        </Link>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h1 className="text-2xl font-extrabold text-[#063D32]">To&apos;lovlar</h1>
          <Link
            href="/dashboard/finance/payments/new"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#38E0C4] px-5 text-sm font-semibold text-[#063D32]"
          >
            <Plus className="h-4 w-4" />
            To&apos;lov qo&apos;shish
          </Link>
        </div>
        <EmptyState
          icon={<Wallet className="h-6 w-6" />}
          title="Hozircha to'lovlar qayd etilmagan"
          description="Buyurtmalar bo'yicha qabul qilingan to'lovlar shu yerda ko'rinadi."
        />
      </div>
    </DashboardShell>
  );
}
