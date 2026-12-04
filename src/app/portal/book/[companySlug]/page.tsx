import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PortalShell } from "@/components/portal/portal-shell";
import { SmartCalculator } from "@/features/pricing/components/smart-calculator";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

async function PortalBookContent({
  params,
}: {
  params: Promise<{ companySlug: string }>;
}) {
  const { companySlug } = await params;
  await requireAuthenticatedUser();

  return (
    <PortalShell>
      <div className="space-y-6">
        <Link
          href={`/book/${companySlug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Kompaniya sahifasiga qaytish
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-[#063D32]">
            Onlayn buyurtma berish ({companySlug})
          </h1>
          <p className="mt-1 text-sm text-[#5B6B65]">
            Xizmat va o&apos;lchamlarni tanlang — yakuniy narx kompaniya tomonidan tasdiqlanadi.
          </p>
        </div>
        <SmartCalculator />
      </div>
    </PortalShell>
  );
}

export default function PortalBookPage({
  params,
}: {
  params: Promise<{ companySlug: string }>;
}) {
  return (
    <React.Suspense fallback={null}>
      <PortalBookContent params={params} />
    </React.Suspense>
  );
}
