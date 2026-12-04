import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";
import { getOrderFormOptions } from "@/features/orders/queries/get-orders";
import { NewOrderWizard } from "@/features/orders/components/new-order-wizard";

export default async function NewOrderPage() {
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];
  const options = await getOrderFormOptions(activeCompany?.companyId ?? null);

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={activeCompany?.role ?? "company_owner"}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <NewOrderWizard
        customers={options.customers}
        services={options.services}
      />
    </DashboardShell>
  );
}
