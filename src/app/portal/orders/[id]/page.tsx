import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ClipboardList } from "lucide-react";
import { PortalShell } from "@/components/portal/portal-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

async function PortalOrderDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await requireAuthenticatedUser();

  return (
    <PortalShell>
      <div className="space-y-6">
        <Link
          href="/portal/orders"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Buyurtmalarga qaytish
        </Link>
        <EmptyState
          icon={<ClipboardList className="h-6 w-6" />}
          title={`Buyurtma #${id}`}
          description="Buyurtma tafsilotlari va real vaqtda kuzatuv Supabase ulanishi faollashtirilgandan so'ng ko'rinadi."
        />
      </div>
    </PortalShell>
  );
}

export default function PortalOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <React.Suspense fallback={null}>
      <PortalOrderDetailContent params={params} />
    </React.Suspense>
  );
}
