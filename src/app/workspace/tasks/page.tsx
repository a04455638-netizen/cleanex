import { ClipboardList } from "lucide-react";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function WorkspaceTasksPage() {
  await requireAuthenticatedUser();

  return (
    <WorkspaceShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold text-[#063D32]">Mening vazifalarim</h1>
        <EmptyState
          icon={<ClipboardList className="h-6 w-6" />}
          title="Vazifalar topilmadi"
          description="Sizga biriktirilgan barcha vazifalar bu yerda ko'rinadi."
        />
      </div>
    </WorkspaceShell>
  );
}
