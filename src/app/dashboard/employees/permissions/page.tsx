import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

const matrix = [
  { area: "Dashboard", owner: "To'liq", manager: "To'liq", operator: "Cheklangan", cleaner: "Yo'q", courier: "Yo'q" },
  { area: "Buyurtmalar", owner: "To'liq", manager: "To'liq", operator: "To'liq", cleaner: "Biriktirilgan", courier: "Biriktirilgan" },
  { area: "Mijozlar", owner: "To'liq", manager: "To'liq", operator: "To'liq", cleaner: "Yo'q", courier: "Aloqa" },
  { area: "Moliya", owner: "To'liq", manager: "Ruxsat bilan", operator: "Yo'q", cleaner: "Yo'q", courier: "Yo'q" },
  { area: "Xodimlar va Ruxsatlar", owner: "To'liq", manager: "Cheklangan", operator: "Yo'q", cleaner: "Yo'q", courier: "Yo'q" },
];

export default async function EmployeePermissionsPage() {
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
          href="/dashboard/employees"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Xodimlarga qaytish
        </Link>
        <h1 className="text-2xl font-extrabold text-[#063D32]">Rollar va ruxsatlar matritsasi</h1>
        <Card className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bo&apos;lim</TableHead>
                <TableHead>Egasi</TableHead>
                <TableHead>Menejer</TableHead>
                <TableHead>Operator</TableHead>
                <TableHead>Xodim</TableHead>
                <TableHead>Kuryer</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {matrix.map((row) => (
                <TableRow key={row.area}>
                  <TableCell className="font-bold">{row.area}</TableCell>
                  <TableCell>{row.owner}</TableCell>
                  <TableCell>{row.manager}</TableCell>
                  <TableCell>{row.operator}</TableCell>
                  <TableCell>{row.cleaner}</TableCell>
                  <TableCell>{row.courier}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </DashboardShell>
  );
}
