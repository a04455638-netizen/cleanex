import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card } from "@/components/ui/card";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

async function EditServiceContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={activeCompany?.role ?? "company_owner"}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <div className="mx-auto max-w-2xl space-y-6">
        <Link
          href="/dashboard/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Xizmatlarga qaytish
        </Link>
        <Card className="p-6">
          <h1 className="text-xl font-extrabold text-[#063D32]">
            Xizmatni tahrirlash ({id})
          </h1>
          <p className="mt-2 text-sm text-[#5B6B65]">
            Xizmat narxini o&apos;zgartirish avvalgi buyurtmalardagi tarixiy narxlarga ta&apos;sir qilmaydi.
          </p>
        </Card>
      </div>
    </DashboardShell>
  );
}

export default function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <React.Suspense fallback={null}>
      <EditServiceContent params={params} />
    </React.Suspense>
  );
}
