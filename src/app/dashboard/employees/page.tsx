import Link from "next/link";
import { Plus, Users, ClipboardList, Calendar, ShieldCheck } from "lucide-react";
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

export default async function EmployeesPage() {
  const ctx = await requireAuthenticatedUser();
  const activeCompany = ctx?.memberships[0];
  const companyId = activeCompany?.companyId ?? null;

  let employees: Array<{
    id: string;
    full_name: string;
    job_position: string;
    phone: string;
    employment_status: string;
  }> = [];

  if (companyId && isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("employees")
      .select("id, full_name, job_position, phone, employment_status")
      .eq("company_id", companyId)
      .order("created_at", { ascending: false })
      .limit(100);
    employees = data ?? [];
  }

  const activeCount = employees.filter((e) => e.employment_status === "active").length;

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
              Xodimlar ({employees.length})
            </h1>
            <p className="mt-1 text-sm text-[#5B6B65]">
              Jamoangizni, vazifalarni va ish jarayonlarini boshqaring.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/dashboard/employees/tasks"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DDEEE8] bg-white px-4 text-xs font-bold text-[#063D32] hover:border-[#24CFC8]"
            >
              <ClipboardList className="h-4 w-4" />
              Vazifalar
            </Link>
            <Link
              href="/dashboard/employees/schedule"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DDEEE8] bg-white px-4 text-xs font-bold text-[#063D32] hover:border-[#24CFC8]"
            >
              <Calendar className="h-4 w-4" />
              Ish jadvali
            </Link>
            <Link
              href="/dashboard/employees/permissions"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DDEEE8] bg-white px-4 text-xs font-bold text-[#063D32] hover:border-[#24CFC8]"
            >
              <ShieldCheck className="h-4 w-4" />
              Ruxsatlar
            </Link>
            <Link
              href="/dashboard/employees/new"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#38E0C4] px-5 text-sm font-semibold text-[#063D32] hover:bg-[#2BCBB0]"
            >
              <Plus className="h-4 w-4" />
              Xodim qo&apos;shish
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Card className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B65]">
              Jami xodimlar
            </p>
            <p className="mt-1 text-2xl font-extrabold text-[#063D32]">{employees.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B65]">
              Faol xodimlar
            </p>
            <p className="mt-1 text-2xl font-extrabold text-[#063D32]">{activeCount}</p>
          </Card>
        </div>

        {employees.length === 0 ? (
          <EmptyState
            icon={<Users className="h-6 w-6" />}
            title="Hozircha xodimlar qo'shilmagan"
            description="Birinchi xodimni qo'shing va jamoangizni shakllantiring."
            action={
              <Link
                href="/dashboard/employees/new"
                className="inline-flex items-center rounded-full bg-[#38E0C4] px-5 py-2 text-sm font-bold text-[#063D32]"
              >
                + Xodim qo&apos;shish
              </Link>
            }
          />
        ) : (
          <Card className="p-0 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ism</TableHead>
                  <TableHead>Lavozim</TableHead>
                  <TableHead>Telefon</TableHead>
                  <TableHead>Holat</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell className="font-bold text-[#063D32]">
                      <Link href={`/dashboard/employees/${e.id}`} className="hover:underline">
                        {e.full_name}
                      </Link>
                    </TableCell>
                    <TableCell>{e.job_position}</TableCell>
                    <TableCell className="font-mono text-xs">{e.phone}</TableCell>
                    <TableCell>
                      <Badge variant="default">{e.employment_status}</Badge>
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
