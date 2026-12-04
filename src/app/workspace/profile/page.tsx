import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function WorkspaceProfilePage() {
  const ctx = await requireAuthenticatedUser();

  return (
    <WorkspaceShell>
      <div className="mx-auto max-w-xl space-y-6">
        <h1 className="text-2xl font-extrabold text-[#063D32]">Xodim profili</h1>
        <Card className="p-6 space-y-4">
          <Input label="To'liq ism" defaultValue={ctx?.fullName ?? ""} disabled />
          <Input label="Email" defaultValue={ctx?.email ?? ""} disabled />
        </Card>
      </div>
    </WorkspaceShell>
  );
}
