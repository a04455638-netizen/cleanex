import Link from "next/link";
import { BarChart3, FileSpreadsheet } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function AnalyticsPage() {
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
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-extrabold text-[#063D32] sm:text-3xl">
              Biznes Analitikasi
            </h1>
            <p className="mt-1 text-sm text-[#5B6B65]">
              Buyurtmalar dinamikasi, xizmatlar samaradorligi va moliyaviy ko&apos;rsatkichlar.
            </p>
          </div>
          <Link
            href="/dashboard/analytics/reports"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#38E0C4] px-5 text-sm font-semibold text-[#063D32]"
          >
            <FileSpreadsheet className="h-4 w-4" />
            Hisobotlar
          </Link>
        </div>

        <EmptyState
          icon={<BarChart3 className="h-6 w-6" />}
          title="Analitika ma'lumotlari yig'ilmoqda"
          description="Buyurtmalar va to'lovlar paydo bo'lishi bilan grafiklar avtomatik shakllanadi."
        />
      </div>
    </DashboardShell>
  );
}
