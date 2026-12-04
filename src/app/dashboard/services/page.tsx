import Link from "next/link";
import { Plus, Calculator, Layers, FolderKanban } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";
import { getOrderFormOptions } from "@/features/orders/queries/get-orders";
import { formatUzs } from "@/features/dashboard/utils/format";

export default async function ServicesPage() {
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];
  const { services } = await getOrderFormOptions(activeCompany?.companyId ?? null);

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
              Xizmatlar va narxlar
            </h1>
            <p className="mt-1 text-sm text-[#5B6B65]">
              Xizmatlaringizni, tariflaringizni va hisob-kitob qoidalarini boshqaring.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/dashboard/services/categories"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#DDEEE8] bg-white px-4 text-xs font-bold text-[#063D32] hover:border-[#24CFC8]"
            >
              <FolderKanban className="h-4 w-4" />
              Kategoriyalar
            </Link>
            <Link
              href="/dashboard/services/calculator"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#DDEEE8] bg-white px-4 text-xs font-bold text-[#063D32] hover:border-[#24CFC8]"
            >
              <Calculator className="h-4 w-4" />
              Narx kalkulyatori
            </Link>
            <Link
              href="/dashboard/services/new"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#38E0C4] px-5 text-sm font-semibold text-[#063D32] hover:bg-[#2BCBB0]"
            >
              <Plus className="h-4 w-4" />
              Yangi xizmat
            </Link>
          </div>
        </div>

        {services.length === 0 ? (
          <EmptyState
            icon={<Layers className="h-6 w-6" />}
            title="Hozircha xizmatlar sozlanmagan"
            description="Birinchi xizmatingizni yarating yoki narx kalkulyatorini sinab ko'ring."
            action={
              <Link
                href="/dashboard/services/new"
                className="inline-flex items-center rounded-full bg-[#38E0C4] px-5 py-2 text-sm font-bold text-[#063D32]"
              >
                + Yangi xizmat
              </Link>
            }
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Card key={s.id} className="flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-[#102820]">{s.name}</h2>
                    <Badge variant="default">{s.unit}</Badge>
                  </div>
                  <p className="mt-2 text-xl font-extrabold text-[#063D32]">
                    {formatUzs(s.unitPrice)}
                  </p>
                </div>
                <div className="mt-4 border-t border-[#F1FAF7] pt-3">
                  <Link
                    href={`/dashboard/services/${s.id}/edit`}
                    className="text-xs font-bold text-[#063D32] hover:text-[#24CFC8]"
                  >
                    Tahrirlash →
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
