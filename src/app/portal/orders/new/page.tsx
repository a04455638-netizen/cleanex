import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { PortalShell } from "@/components/portal/portal-shell";
import { EmptyState } from "@/components/ui/states";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function PortalNewOrderPage() {
  await requireAuthenticatedUser();

  return (
    <PortalShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold text-[#063D32]">Yangi buyurtma</h1>
        <EmptyState
          icon={<PlusCircle className="h-6 w-6" />}
          title="Kompaniya havolasi orqali buyurtma bering"
          description="Har bir tozalash kompaniyasining o'z onlayn buyurtma sahifasi (/book/kompaniya-nomi) mavjud."
          action={
            <Link
              href="/portal/orders"
              className="inline-flex items-center rounded-full bg-[#38E0C4] px-5 py-2 text-sm font-bold text-[#063D32]"
            >
              Buyurtmalarimga qaytish
            </Link>
          }
        />
      </div>
    </PortalShell>
  );
}
