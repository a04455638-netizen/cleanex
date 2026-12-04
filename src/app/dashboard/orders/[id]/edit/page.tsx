import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";
import { getOrderDetail } from "@/features/orders/queries/get-orders";
import { isOrderEditable } from "@/features/orders/utils/workflow";

async function OrderEditContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];
  const order = await getOrderDetail({
    companyId: activeCompany?.companyId ?? null,
    orderId: id,
  });

  const editable = order ? isOrderEditable(order.status) : false;

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={activeCompany?.role ?? "company_owner"}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <div className="space-y-6">
        <Link
          href={`/dashboard/orders/${id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Buyurtmaga qaytish
        </Link>

        {!order || !editable ? (
          <EmptyState
            icon={<Lock className="h-6 w-6" />}
            title="Buyurtmani tahrirlash mumkin emas"
            description="Buyurtma topilmadi yoki yakunlangan/bekor qilingan holatda."
          />
        ) : (
          <div className="rounded-2xl border border-[#DDEEE8] bg-white p-6">
            <h1 className="text-xl font-extrabold text-[#063D32]">
              Buyurtmani tahrirlash: {order.orderNumber}
            </h1>
            <p className="mt-2 text-sm text-[#5B6B65]">
              Tahrirlash formasi Supabase ulanishi va Phase 06 migratsiyalari faollashtirilgandan
              so&apos;ng ishlaydi.
            </p>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}

export default function OrderEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <React.Suspense fallback={null}>
      <OrderEditContent params={params} />
    </React.Suspense>
  );
}
