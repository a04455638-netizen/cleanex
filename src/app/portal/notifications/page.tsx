import { Bell } from "lucide-react";
import { PortalShell } from "@/components/portal/portal-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function PortalNotificationsPage() {
  await requireAuthenticatedUser();

  return (
    <PortalShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold text-[#063D32]">Xabarnomalar</h1>
        <EmptyState
          icon={<Bell className="h-6 w-6" />}
          title="Yangi xabarnomalar yo'q"
          description="Buyurtma holati o'zgarganda xabarnomalar shu yerda ko'rinadi."
        />
      </div>
    </PortalShell>
  );
}
