import Link from "next/link";
import { CleanixLogo } from "@/components/brand/cleanix-logo";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function DashboardPage() {
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];

  return (
    <div className="min-h-screen bg-[#F8FFFD] text-[#102820]">
      <header className="border-b border-[#DDEEE8] bg-white">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3.5 sm:px-6">
          <CleanixLogo size="md" />
          <div className="flex items-center gap-3">
            {ctx && ctx.memberships.length > 1 && (
              <Link
                href="/select-company"
                className="rounded-full border border-[#DDEEE8] px-4 py-1.5 text-xs font-semibold text-[#063D32] hover:bg-[#F8FFFD]"
              >
                Kompaniyani almashtirish
              </Link>
            )}
            <Link
              href="/login"
              className="rounded-full bg-[#063D32] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Chiqish
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
        <Card className="p-8 space-y-4">
          <Badge variant="primary">Protected Workspace (Phase 07)</Badge>
          <h1 className="text-3xl font-extrabold text-[#063D32]">
            Xush kelibsiz, {ctx?.fullName ?? "Mehmon"}!
          </h1>
          <div className="grid gap-4 pt-2 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD] p-4">
              <p className="text-xs font-semibold text-[#5B6B65]">Kompaniya</p>
              <p className="mt-1 text-base font-bold text-[#102820]">
                {activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
              </p>
            </div>
            <div className="rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD] p-4">
              <p className="text-xs font-semibold text-[#5B6B65]">Tasdiqlangan rol</p>
              <p className="mt-1 text-base font-bold text-[#102820]">
                {activeCompany?.role ?? "—"}
              </p>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
