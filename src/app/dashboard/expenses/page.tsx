import Link from "next/link";
import { Plus, Receipt, FolderKanban } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function ExpensesPage() {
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
            <h1 className="text-2xl font-extrabold text-[#063D32] sm:text-3xl">Xarajatlar</h1>
            <p className="mt-1 text-sm text-[#5B6B65]">
              Kompaniyangizning barcha operatsion xarajatlarini nazorat qiling.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/dashboard/expenses/categories"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DDEEE8] bg-white px-4 text-xs font-bold text-[#063D32] hover:border-[#24CFC8]"
            >
              <FolderKanban className="h-4 w-4" />
              Kategoriyalar
            </Link>
            <Link
              href="/dashboard/expenses/new"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#38E0C4] px-5 text-sm font-semibold text-[#063D32]"
            >
              <Plus className="h-4 w-4" />
              Xarajat qo&apos;shish
            </Link>
          </div>
        </div>

        <EmptyState
          icon={<Receipt className="h-6 w-6" />}
          title="Hozircha xarajatlar kiritilmagan"
          description="Ijara, kommunal, yuvish vositalari va boshqa xarajatlarni qayd eting."
        />
      </div>
    </DashboardShell>
  );
}
