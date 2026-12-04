import Link from "next/link";
import { Plus, Users } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function CustomersPage() {
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];
  const companyId = activeCompany?.companyId ?? null;

  let customers: Array<{
    id: string;
    full_name: string;
    phone: string;
    address: string | null;
    customer_status: string;
  }> = [];

  if (companyId && isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("customers")
      .select("id, full_name, phone, address, customer_status")
      .eq("company_id", companyId)
      .order("created_at", { ascending: false })
      .limit(100);
    customers = data ?? [];
  }

  return (
    <DashboardShell
      userName={ctx?.fullName ?? "Mehmon"}
      companyName={activeCompany?.companyName ?? "Kompaniya biriktirilmagan"}
      role={activeCompany?.role ?? "company_owner"}
      hasMultipleCompanies={(ctx?.memberships.length ?? 0) > 1}
    >
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#063D32] sm:text-3xl">
              Mijozlar ({customers.length})
            </h1>
            <p className="mt-1 text-sm text-[#5B6B65]">
              Mijozlar bazasi, aloqa ma&apos;lumotlari va buyurtmalar tarixi.
            </p>
          </div>
          <Link
            href="/dashboard/customers/new"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#38E0C4] px-5 text-sm font-semibold text-[#063D32] hover:bg-[#2BCBB0]"
          >
            <Plus className="h-4 w-4" />
            Yangi mijoz
          </Link>
        </div>

        {customers.length === 0 ? (
          <EmptyState
            icon={<Users className="h-6 w-6" />}
            title="Hozircha mijozlar yo'q"
            description="Birinchi mijozingizni qo'shing — u buyurtma yaratishda ham darhol ko'rinadi."
            action={
              <Link
                href="/dashboard/customers/new"
                className="inline-flex items-center rounded-full bg-[#38E0C4] px-5 py-2 text-sm font-bold text-[#063D32]"
              >
                + Yangi mijoz
              </Link>
            }
          />
        ) : (
          <Card className="p-0 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ism</TableHead>
                  <TableHead>Telefon</TableHead>
                  <TableHead>Manzil</TableHead>
                  <TableHead>Holat</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-bold text-[#063D32]">
                      <Link href={`/dashboard/customers/${c.id}`} className="hover:underline">
                        {c.full_name}
                      </Link>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{c.phone}</TableCell>
                    <TableCell className="text-[#5B6B65]">{c.address ?? "—"}</TableCell>
                    <TableCell>
                      <Badge variant="default">{c.customer_status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        )}
      </div>
    </DashboardShell>
  );
}
