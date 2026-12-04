import Link from "next/link";
import { ClipboardList, Calendar } from "lucide-react";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function WorkspaceHomePage() {
  const ctx = await requireAuthenticatedUser();

  return (
    <WorkspaceShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-[#063D32]">
            Xush kelibsiz, {ctx?.fullName ?? "Xodim"}!
          </h1>
          <p className="mt-1 text-sm text-[#5B6B65]">
            Bugungi vazifalaringiz va ish jadvalingiz.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link href="/workspace/tasks">
            <Card className="p-5 flex items-center justify-between hover:border-[#24CFC8]">
              <div>
                <p className="text-xs font-semibold text-[#5B6B65]">Bugungi vazifalar</p>
                <p className="mt-1 text-2xl font-extrabold text-[#063D32]">0</p>
              </div>
              <ClipboardList className="h-6 w-6 text-[#24CFC8]" />
            </Card>
          </Link>
          <Link href="/workspace/schedule">
            <Card className="p-5 flex items-center justify-between hover:border-[#24CFC8]">
              <div>
                <p className="text-xs font-semibold text-[#5B6B65]">Navbatdagi smena</p>
                <p className="mt-1 text-sm font-bold text-[#063D32]">Jadvalni ko&apos;rish</p>
              </div>
              <Calendar className="h-6 w-6 text-[#24CFC8]" />
            </Card>
          </Link>
        </div>

        <EmptyState
          icon={<ClipboardList className="h-6 w-6" />}
          title="Bugun uchun vazifalar yo'q"
          description="Sizga yangi vazifa biriktirilganda u shu yerda ko'rinadi."
        />
      </div>
    </WorkspaceShell>
  );
}
