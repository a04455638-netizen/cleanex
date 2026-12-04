import * as React from "react";
import Link from "next/link";
import { ArrowLeft, UserCheck } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

async function EmployeeProfileContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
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
        <EmptyState
          icon={<UserCheck className="h-6 w-6" />}
          title={`Xodim profili (${id})`}
          description="Xodimning umumiy ma'lumotlari, vazifalari, ish jadvali va samaradorligi bu yerda ko'rinadi."
          action={
            <Link
              href={`/dashboard/employees/${id}/edit`}
              className="inline-flex items-center rounded-full bg-[#38E0C4] px-5 py-2 text-sm font-bold text-[#063D32]"
            >
              Tahrirlash
            </Link>
          }
        />
      </div>
    </DashboardShell>
  );
}

export default function EmployeeProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <React.Suspense fallback={null}>
      <EmployeeProfileContent params={params} />
    </React.Suspense>
  );
}
