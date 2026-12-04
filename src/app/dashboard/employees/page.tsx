import Link from "next/link";
import { Plus, Users, ClipboardList, Calendar, ShieldCheck } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function EmployeesPage() {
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
            <h1 className="text-2xl font-extrabold tracking-tight text-[#063D32] sm:text-3xl">
              Xodimlar
            </h1>
            <p className="mt-1 text-sm text-[#5B6B65]">
              Jamoangizni, vazifalarni va ish jarayonlarini boshqaring.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/dashboard/employees/tasks"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DDEEE8] bg-white px-4 text-xs font-bold text-[#063D32] hover:border-[#24CFC8]"
            >
              <ClipboardList className="h-4 w-4" />
              Vazifalar
            </Link>
            <Link
              href="/dashboard/employees/schedule"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DDEEE8] bg-white px-4 text-xs font-bold text-[#063D32] hover:border-[#24CFC8]"
            >
              <Calendar className="h-4 w-4" />
              Ish jadvali
            </Link>
            <Link
              href="/dashboard/employees/permissions"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DDEEE8] bg-white px-4 text-xs font-bold text-[#063D32] hover:border-[#24CFC8]"
            >
              <ShieldCheck className="h-4 w-4" />
              Ruxsatlar
            </Link>
            <Link
              href="/dashboard/employees/new"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#38E0C4] px-5 text-sm font-semibold text-[#063D32] hover:bg-[#2BCBB0]"
            >
              <Plus className="h-4 w-4" />
              Xodim qo&apos;shish
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            "Jami xodimlar",
            "Faol xodimlar",
            "Bugun ishda",
            "Ta'tildagi xodimlar",
            "Bajarilayotgan vazifalar",
            "Yakunlangan vazifalar",
          ].map((label) => (
            <Card key={label} className="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B65]">
                {label}
              </p>
              <p className="mt-1 text-2xl font-extrabold text-[#063D32]">0</p>
            </Card>
          ))}
        </div>

        <EmptyState
          icon={<Users className="h-6 w-6" />}
          title="Hozircha xodimlar qo'shilmagan"
          description="Birinchi xodimni qo'shing va unga xavfsiz taklif havolasini yuboring."
          action={
            <Link
              href="/dashboard/employees/new"
              className="inline-flex items-center rounded-full bg-[#38E0C4] px-5 py-2 text-sm font-bold text-[#063D32]"
            >
              + Xodim qo&apos;shish
            </Link>
          }
        />
      </div>
    </DashboardShell>
  );
}
