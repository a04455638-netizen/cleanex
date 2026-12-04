import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function EmployeeSchedulePage() {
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
          href="/dashboard/employees"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Xodimlarga qaytish
        </Link>
        <h1 className="text-2xl font-extrabold text-[#063D32]">Ish jadvali (Asia/Tashkent)</h1>
        <EmptyState
          icon={<Calendar className="h-6 w-6" />}
          title="Smenalar rejalashtirilmagan"
          description="Xodimlar uchun haftalik va oylik ish smenalarini bu yerda boshqaring."
        />
      </div>
    </DashboardShell>
  );
}
