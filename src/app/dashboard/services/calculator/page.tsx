import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";
import { SmartCalculator } from "@/features/pricing/components/smart-calculator";

export default async function CalculatorPage() {
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={activeCompany?.role ?? "company_owner"}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <div className="space-y-6">
        <Link
          href="/dashboard/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Xizmatlarga qaytish
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-[#063D32] sm:text-3xl">
            Aqlli narx kalkulyatori
          </h1>
          <p className="mt-1 text-sm text-[#5B6B65]">
            Barcha o&apos;lchov birliklari va qo&apos;shimcha xizmatlar bo&apos;yicha tezkor hisob-kitob.
          </p>
        </div>
        <SmartCalculator />
      </div>
    </DashboardShell>
  );
}
