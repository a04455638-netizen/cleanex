import Link from "next/link";
import { ClipboardList, MapPin, PlusCircle } from "lucide-react";
import { PortalShell } from "@/components/portal/portal-shell";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function PortalHomePage() {
  const ctx = await requireAuthenticatedUser();

  return (
    <PortalShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-extrabold text-[#063D32] sm:text-3xl">
              Xush kelibsiz, {ctx?.fullName ?? "Mijoz"}!
            </h1>
            <p className="mt-1 text-sm text-[#5B6B65]">
              Faol buyurtmalaringiz va yetkazib berish holatini kuzating.
            </p>
          </div>
          <Link
            href="/portal/orders"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#38E0C4] px-6 text-sm font-bold text-[#063D32] hover:bg-[#2BCBB0]"
          >
            <PlusCircle className="h-4 w-4" />
            Buyurtmalarim
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#5B6B65]">Saqlangan manzillar</p>
              <p className="mt-1 text-base font-bold text-[#102820]">Manzillarni boshqarish</p>
            </div>
            <Link
              href="/portal/addresses"
              className="rounded-full bg-[#E9FBF6] p-2.5 text-[#063D32]"
            >
              <MapPin className="h-5 w-5" />
            </Link>
          </Card>

          <Card className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#5B6B65]">Yordam</p>
              <p className="mt-1 text-base font-bold text-[#102820]">Savol yoki murojaat</p>
            </div>
            <Link
              href="/portal/support"
              className="rounded-full bg-[#E9FBF6] px-4 py-2 text-xs font-bold text-[#063D32]"
            >
              Bog&apos;lanish
            </Link>
          </Card>
        </div>

        <EmptyState
          icon={<ClipboardList className="h-6 w-6" />}
          title="Hozircha faol buyurtmalaringiz yo'q"
          description="Tozalash xizmatiga onlayn buyurtma berish uchun kompaniya havolasidan foydalaning."
        />
      </div>
    </PortalShell>
  );
}
