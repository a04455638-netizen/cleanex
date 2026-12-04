import { MapPin } from "lucide-react";
import { PortalShell } from "@/components/portal/portal-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function PortalAddressesPage() {
  await requireAuthenticatedUser();

  return (
    <PortalShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-[#063D32]">Saqlangan manzillar</h1>
          <p className="mt-1 text-sm text-[#5B6B65]">
            Olib ketish va yetkazib berish uchun manzillaringizni saqlang.
          </p>
        </div>
        <EmptyState
          icon={<MapPin className="h-6 w-6" />}
          title="Saqlangan manzillar yo'q"
          description="Uy, Ofis yoki boshqa manzillarni bu yerda boshqarishingiz mumkin."
        />
      </div>
    </PortalShell>
  );
}
