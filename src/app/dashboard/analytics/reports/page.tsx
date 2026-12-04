import Link from "next/link";
import { ArrowLeft, FileSpreadsheet } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function AnalyticsReportsPage() {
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
          href="/dashboard/analytics"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Analitikaga qaytish
        </Link>
        <h1 className="text-2xl font-extrabold text-[#063D32]">Hisobotlar va Eksport</h1>
        <EmptyState
          icon={<FileSpreadsheet className="h-6 w-6" />}
          title="Eksport uchun ma'lumotlar mavjud emas"
          description="To'lovlar, xarajatlar va buyurtmalar bo'yicha CSV va A4 hisobotlar shu yerda shakllanadi."
        />
      </div>
    </DashboardShell>
  );
}
