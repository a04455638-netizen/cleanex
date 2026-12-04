import { Calendar } from "lucide-react";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function WorkspaceSchedulePage() {
  await requireAuthenticatedUser();

  return (
    <WorkspaceShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold text-[#063D32]">Ish jadvalim</h1>
        <EmptyState
          icon={<Calendar className="h-6 w-6" />}
          title="Rejalashtirilgan smenalar yo'q"
          description="Ish smenalaringiz va ta'til so'rovlari shu yerda ko'rinadi."
        />
      </div>
    </WorkspaceShell>
  );
}
