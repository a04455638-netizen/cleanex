import * as React from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";
import { getCompanyOrders } from "@/features/orders/queries/get-orders";
import { OrdersView } from "@/features/orders/components/orders-view";

async function OrdersContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];

  const result = await getCompanyOrders({
    companyId: activeCompany?.companyId ?? null,
    search: sp.q,
    status: sp.status,
    page: sp.page ? Number(sp.page) : 1,
  });

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={activeCompany?.role ?? "company_owner"}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <OrdersView
        orders={result.orders}
        stats={result.stats}
        dataSourceStatus={result.dataSourceStatus}
      />
    </DashboardShell>
  );
}

export default function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string }>;
}) {
  return (
    <React.Suspense fallback={null}>
      <OrdersContent searchParams={searchParams} />
    </React.Suspense>
  );
}
