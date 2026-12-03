import * as React from "react";
import Link from "next/link";
import { Layers } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

const moduleTitles: Record<string, string> = {
  orders: "Buyurtmalar",
  customers: "Mijozlar",
  services: "Xizmatlar va narxlar",
  employees: "Xodimlar",
  deliveries: "Yetkazib berish",
  finance: "Moliya",
  expenses: "Xarajatlar",
  analytics: "Analitika",
  notifications: "Xabarnomalar",
  settings: "Sozlamalar",
  subscription: "Tarif va obuna",
  help: "Yordam",
};

async function ModuleContent({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module } = await params;
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];
  const title = moduleTitles[module] ?? "Bo'lim";

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={activeCompany?.role ?? "company_owner"}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold text-[#063D32]">{title}</h1>
        <EmptyState
          icon={<Layers className="h-6 w-6" />}
          title={`${title} moduli tayyorlanmoqda`}
          description="Ushbu bo'lim keyingi rivojlantirish bosqichida to'liq ishga tushiriladi."
          action={
            <Link
              href="/dashboard"
              className="inline-flex items-center rounded-full bg-[#38E0C4] px-5 py-2 text-sm font-bold text-[#063D32]"
            >
              Bosh sahifaga qaytish
            </Link>
          }
        />
      </div>
    </DashboardShell>
  );
}

export default function DashboardModulePage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  return (
    <React.Suspense fallback={null}>
      <ModuleContent params={params} />
    </React.Suspense>
  );
}
