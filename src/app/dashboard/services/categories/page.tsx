import Link from "next/link";
import { ArrowLeft, FolderKanban } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function ServiceCategoriesPage() {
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
          href="/dashboard/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Xizmatlarga qaytish
        </Link>
        <h1 className="text-2xl font-extrabold text-[#063D32]">Xizmat kategoriyalari</h1>
        <EmptyState
          icon={<FolderKanban className="h-6 w-6" />}
          title="Kategoriyalar ro'yxati bo'sh"
          description="Kompaniyangiz uchun gilam, parda, mebel va boshqa kategoriyalarni yarating."
        />
      </div>
    </DashboardShell>
  );
}
