import { Bell } from "lucide-react";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function WorkspaceNotificationsPage() {
  await requireAuthenticatedUser();

  return (
    <WorkspaceShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold text-[#063D32]">Ichki xabarnomalar</h1>
        <EmptyState
          icon={<Bell className="h-6 w-6" />}
          title="Yangi xabarnomalar yo'q"
          description="Yangi vazifa yoki smena o'zgarishlari haqida ichki xabarnomalar shu yerda chiqadi."
        />
      </div>
    </WorkspaceShell>
  );
}
