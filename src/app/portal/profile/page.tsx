import { PortalShell } from "@/components/portal/portal-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function PortalProfilePage() {
  const ctx = await requireAuthenticatedUser();

  return (
    <PortalShell>
      <div className="mx-auto max-w-xl space-y-6">
        <h1 className="text-2xl font-extrabold text-[#063D32]">Profil</h1>
        <Card className="p-6 space-y-4">
          <Input label="To'liq ism" defaultValue={ctx?.fullName ?? ""} disabled />
          <Input label="Email" defaultValue={ctx?.email ?? ""} disabled />
          <p className="text-xs text-[#5B6B65]">
            Profil ma&apos;lumotlarini tahrirlash Supabase ulanishi faollashtirilgandan so&apos;ng ishlaydi.
          </p>
        </Card>
      </div>
    </PortalShell>
  );
}
