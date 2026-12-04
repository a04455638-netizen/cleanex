import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { KpiGrid } from "@/features/dashboard/components/kpi-grid";
import { RevenueChart } from "@/features/dashboard/components/revenue-chart";
import { RecentOrdersTable } from "@/features/dashboard/components/recent-orders-table";
import { OnboardingChecklistCard } from "@/features/dashboard/components/onboarding-checklist";
import { getDashboardData } from "@/features/dashboard/queries/get-dashboard-data";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function DashboardPage() {
  const ctx = await requireAuthenticatedUser();
  if (ctx && ctx.memberships.length === 0) {
    redirect("/onboarding");
  }
  const activeCompany = ctx?.memberships[0];
  const companyId = activeCompany?.companyId ?? null;
  const companyName = activeCompany?.companyName ?? "Kompaniya biriktirilmagan";
  const role = activeCompany?.role ?? "company_owner";

  const data = await getDashboardData({ companyId, role });

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={companyName}
      role={role}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#063D32] sm:text-3xl">
              Xush kelibsiz, {ctx?.fullName ?? "Mehmon"}!
            </h1>
            <p className="mt-1 text-sm text-[#5B6B65]">
              {companyName} • Biznesingizning bugungi holatini kuzating.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/dashboard/orders/new"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#38E0C4] px-5 text-sm font-semibold text-[#063D32] hover:bg-[#2BCBB0] transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Yangi buyurtma</span>
            </Link>
          </div>
        </div>

        <KpiGrid kpis={data.kpis} canViewFinance={data.canViewFinance} />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            {data.canViewFinance && <RevenueChart data={data.revenueSeries} />}
            <RecentOrdersTable rows={data.recentOrders} />
          </div>
          <div className="lg:col-span-4 space-y-6">
            <OnboardingChecklistCard checklist={data.checklist} />
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
