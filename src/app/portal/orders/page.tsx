import { ClipboardList } from "lucide-react";
import { PortalShell } from "@/components/portal/portal-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function PortalOrdersPage() {
  await requireAuthenticatedUser();

  return (
    <PortalShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-[#063D32]">Buyurtmalarim</h1>
          <p className="mt-1 text-sm text-[#5B6B65]">
            Barcha faol, yakunlangan va bekor qilingan buyurtmalaringiz.
          </p>
        </div>

        <EmptyState
          icon={<ClipboardList className="h-6 w-6" />}
          title="Buyurtmalar topilmadi"
          description="Sizning hisobingizga bog'langan buyurtmalar bu yerda ko'rinadi."
        />
      </div>
    </PortalShell>
  );
}
