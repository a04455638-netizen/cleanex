import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ClipboardList } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";
import { getOrderDetail } from "@/features/orders/queries/get-orders";
import { formatUzs, formatTashkentDate } from "@/features/dashboard/utils/format";
import { orderStatusLabels, paymentStatusLabels } from "@/i18n/orders";

async function OrderDetailContent({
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

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={activeCompany?.role ?? "company_owner"}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <div className="space-y-6">
        <Link
          href="/dashboard/orders"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8] print:hidden"
        >
          <ArrowLeft className="h-4 w-4" />
          Buyurtmalarga qaytish
        </Link>

        {!order ? (
          <EmptyState
            icon={<ClipboardList className="h-6 w-6" />}
            title="Buyurtma topilmadi"
            description="Ushbu buyurtma mavjud emas yoki unga kirish huquqingiz yo'q."
          />
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-2xl font-extrabold text-[#063D32] font-mono">
                  {order.orderNumber}
                </h1>
                <p className="text-xs text-[#5B6B65]">
                  Yaratilgan sana: {formatTashkentDate(order.createdAt)}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">{orderStatusLabels.uz[order.status]}</Badge>
                <Badge variant="outline">
                  {paymentStatusLabels.uz[order.paymentStatus]}
                </Badge>
                <Link
                  href={`/dashboard/orders/${order.id}/edit`}
                  className="rounded-full border border-[#DDEEE8] bg-white px-4 py-1.5 text-xs font-bold text-[#063D32] hover:border-[#24CFC8] print:hidden"
                >
                  Tahrirlash
                </Link>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="p-5 space-y-2">
                <h2 className="text-sm font-bold text-[#063D32]">Mijoz ma&apos;lumotlari</h2>
                <p className="text-sm font-semibold text-[#102820]">{order.customerName}</p>
                <p className="text-xs text-[#5B6B65]">{order.customerPhone}</p>
              </Card>

              <Card className="p-5 space-y-2">
                <h2 className="text-sm font-bold text-[#063D32]">Yetkazib berish</h2>
                <p className="text-xs text-[#5B6B65]">
                  Olib ketish: {order.pickupAddress ?? "Ko'rsatilmagan"}
                </p>
                <p className="text-xs text-[#5B6B65]">
                  Yetkazish: {order.deliveryAddress ?? "Ko'rsatilmagan"}
                </p>
              </Card>

              <Card className="p-5 space-y-2">
                <h2 className="text-sm font-bold text-[#063D32]">Moliyaviy xulosa</h2>
                <p className="text-xs text-[#5B6B65]">
                  Jami: <strong className="text-[#102820]">{formatUzs(order.totalAmount)}</strong>
                </p>
                <p className="text-xs text-[#5B6B65]">
                  To&apos;langan: <strong className="text-[#10B981]">{formatUzs(order.paidAmount)}</strong>
                </p>
              </Card>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <React.Suspense fallback={null}>
      <OrderDetailContent params={params} />
    </React.Suspense>
  );
}
