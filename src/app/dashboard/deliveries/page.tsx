import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";
import { DeliveriesView } from "@/features/deliveries/components/deliveries-view";

export default async function DeliveriesPage() {
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={activeCompany?.role ?? "company_owner"}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <DeliveriesView />
    </DashboardShell>
  );
}
