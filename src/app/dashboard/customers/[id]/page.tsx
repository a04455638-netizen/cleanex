import Link from "next/link";
import { ArrowLeft, Users } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];
  const companyId = activeCompany?.companyId ?? null;

  let customer: {
    id: string;
    full_name: string;
    phone: string;
    address: string | null;
    notes: string | null;
    customer_status: string;
  } | null = null;

  if (companyId && isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("customers")
      .select("id, full_name, phone, address, notes, customer_status")
      .eq("company_id", companyId)
      .eq("id", id)
      .maybeSingle();
    customer = data;
  }

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={activeCompany?.role ?? "company_owner"}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <div className="space-y-6">
        <Link
          href="/dashboard/customers"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Mijozlarga qaytish
        </Link>

        {!customer ? (
          <EmptyState
            icon={<Users className="h-6 w-6" />}
            title="Mijoz topilmadi"
            description="Ushbu mijoz mavjud emas yoki unga kirish huquqingiz yo'q."
          />
        ) : (
          <Card className="p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-extrabold text-[#063D32]">
                {customer.full_name}
              </h1>
              <Badge variant="default">{customer.customer_status}</Badge>
            </div>
            <p className="text-sm text-[#5B6B65]">
              Telefon: <strong className="font-mono text-[#102820]">{customer.phone}</strong>
            </p>
            <p className="text-sm text-[#5B6B65]">
              Manzil: {customer.address ?? "Ko'rsatilmagan"}
            </p>
            {customer.notes && (
              <p className="text-sm text-[#5B6B65]">Izoh: {customer.notes}</p>
            )}
          </Card>
        )}
      </div>
    </DashboardShell>
  );
}
