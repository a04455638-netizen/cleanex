import Link from "next/link";
import { Plus, Wallet, Receipt, TrendingUp, AlertCircle, Lock } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { StatsCard } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import { RevenueChart } from "@/features/dashboard/components/revenue-chart";
import { formatUzs } from "@/features/dashboard/utils/format";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function FinancePage() {
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];
  const role = activeCompany?.role ?? "company_owner";
  const canViewFinance = role === "company_owner" || role === "manager";

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={role}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      {!canViewFinance ? (
        <EmptyState
          icon={<Lock className="h-6 w-6" />}
          title="Ruxsat cheklangan"
          description="Moliyaviy ma'lumotlarni faqat kompaniya egasi yoki ruxsat etilgan menejer ko'rishi mumkin."
        />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#063D32] sm:text-3xl">
                Moliya
              </h1>
              <p className="mt-1 text-sm text-[#5B6B65]">
                Daromadlaringiz, xarajatlaringiz va pul oqimini nazorat qiling.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/dashboard/finance/payments"
                className="inline-flex h-10 items-center rounded-full border border-[#DDEEE8] bg-white px-4 text-xs font-bold text-[#063D32] hover:border-[#24CFC8]"
              >
                To&apos;lovlar
              </Link>
              <Link
                href="/dashboard/finance/debts"
                className="inline-flex h-10 items-center rounded-full border border-[#DDEEE8] bg-white px-4 text-xs font-bold text-[#063D32] hover:border-[#24CFC8]"
              >
                Qarzdorlik
              </Link>
              <Link
                href="/dashboard/finance/payments/new"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#38E0C4] px-5 text-sm font-semibold text-[#063D32] hover:bg-[#2BCBB0]"
              >
                <Plus className="h-4 w-4" />
                To&apos;lov qo&apos;shish
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatsCard label="Jami pul tushumi" value={formatUzs(0)} icon={<Wallet className="h-5 w-5" />} />
            <StatsCard label="Jami buyurtmalar qiymati" value={formatUzs(0)} icon={<TrendingUp className="h-5 w-5" />} />
            <StatsCard label="Jami xarajatlar" value={formatUzs(0)} icon={<Receipt className="h-5 w-5" />} />
            <StatsCard label="Sof pul oqimi" value={formatUzs(0)} icon={<TrendingUp className="h-5 w-5" />} />
            <StatsCard label="Mijozlar qarzdorligi" value={formatUzs(0)} icon={<AlertCircle className="h-5 w-5" />} />
            <StatsCard label="O'rtacha buyurtma qiymati" value={formatUzs(0)} icon={<Wallet className="h-5 w-5" />} />
          </div>

          <RevenueChart data={[]} />
        </div>
      )}
    </DashboardShell>
  );
}
