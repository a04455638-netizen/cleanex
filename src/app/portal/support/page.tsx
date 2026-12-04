import { LifeBuoy } from "lucide-react";
import { PortalShell } from "@/components/portal/portal-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function PortalSupportPage() {
  await requireAuthenticatedUser();

  return (
    <PortalShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold text-[#063D32]">Qo&apos;llab-quvvatlash</h1>
        <EmptyState
          icon={<LifeBuoy className="h-6 w-6" />}
          title="Murojaatlar bo'limi"
          description="Buyurtma, yetkazib berish yoki narxlar bo'yicha savollaringizni kompaniyaga yuborishingiz mumkin."
        />
      </div>
    </PortalShell>
  );
}
