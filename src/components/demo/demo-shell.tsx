"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Layers,
  Calculator,
  UserCheck,
  Truck,
  Wallet,
  BarChart3,
  Settings,
  RotateCcw,
  Home,
  Menu,
  X,
  Compass,
} from "lucide-react";
import { CleanixLogo } from "@/components/brand/cleanix-logo";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { useDemoStore } from "@/features/demo/context/demo-store";
import { cn } from "@/lib/utils";

const demoNav = [
  { href: "/demo", label: "Bosh sahifa", icon: LayoutDashboard },
  { href: "/demo/orders", label: "Buyurtmalar", icon: ClipboardList },
  { href: "/demo/calculator", label: "Narx kalkulyatori", icon: Calculator },
  { href: "/demo/customers", label: "Mijozlar (CRM)", icon: Users },
  { href: "/demo/services", label: "Xizmatlar", icon: Layers },
  { href: "/demo/employees", label: "Xodimlar", icon: UserCheck },
  { href: "/demo/deliveries", label: "Yetkazib berish", icon: Truck },
  { href: "/demo/finance", label: "Moliya", icon: Wallet },
  { href: "/demo/analytics", label: "Analitika", icon: BarChart3 },
  { href: "/demo/settings", label: "Sozlamalar", icon: Settings },
];

const tourSteps = [
  { title: "1. Dashboard", desc: "Tozalik biznesining umumiy holati, buyurtmalar va pul oqimi." },
  { title: "2. Buyurtmalar", desc: "Jadval va Kanban ko'rinishida buyurtmalarni boshqaring." },
  { title: "3. Kalkulyator", desc: "Gilam, parda va mebel narxlarini avtomatik hisoblang." },
  { title: "4. Mijozlar CRM", desc: "Mijozlar bazasi, buyurtmalar tarixi va qarzdorlik nazorati." },
  { title: "5. Logistika va Xarita", desc: "OpenStreetMap xaritasi orqali kuryer nuqtalarini ko'ring." },
  { title: "6. Moliya", desc: "To'lovlar, xarajatlar va sof pul oqimi grafiklari." },
];

export function DemoShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { resetDemo } = useDemoStore();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [confirmReset, setConfirmReset] = React.useState(false);
  const [tourStep, setTourStep] = React.useState<number | null>(null);

  const sidebar = (
    <div className="flex h-full flex-col justify-between border-r border-[#DDEEE8] bg-white p-4">
      <div className="space-y-5 overflow-y-auto">
        <Link href="/demo" onClick={() => setMobileOpen(false)}>
          <CleanixLogo size="sm" />
        </Link>
        <div className="rounded-xl border border-[#DDEEE8] bg-[#F8FFFD] px-3 py-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#24CFC8]">
            Demo Kompaniya
          </p>
          <p className="mt-0.5 text-sm font-bold text-[#063D32]">CLEANIX Demo Company</p>
          <p className="text-[11px] text-[#5B6B65]">Toshkent, O&apos;zbekiston</p>
        </div>

        <nav className="space-y-1" aria-label="Demo navigation">
          {demoNav.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/demo"
                ? pathname === "/demo"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold transition-colors",
                  active
                    ? "bg-[#E9FBF6] text-[#063D32]"
                    : "text-[#5B6B65] hover:bg-[#F8FFFD] hover:text-[#102820]"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#DDEEE8] pt-3">
        <Button
          variant="outline"
          size="sm"
          className="w-full"
          onClick={() => setTourStep(0)}
        >
          <Compass className="h-4 w-4" />
          Qo&apos;llanma (Tour)
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FFFD] text-[#102820]">
      {/* Persistent Demo Mode Banner */}
      <div className="sticky top-0 z-50 border-b border-[#24CFC8]/40 bg-[#063D32] px-4 py-2 text-white">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#38E0C4] px-2.5 py-0.5 font-extrabold text-[#063D32]">
              DEMO REJIMI — Namunaviy ma&apos;lumotlar
            </span>
            <span className="hidden sm:inline text-[#A7F3D0]">
              Platformani sinab ko&apos;ring. O&apos;zgarishlar haqiqiy ma&apos;lumotlar bazasiga ta&apos;sir qilmaydi.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-semibold hover:bg-white/20 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Demoni qayta boshlash
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-bold text-[#063D32]"
            >
              <Home className="h-3 w-3" />
              Bosh sahifaga qaytish
            </Link>
          </div>
        </div>
      </div>

      <div className="flex flex-1">
        <aside className="hidden lg:block w-[250px] shrink-0">
          <div className="sticky top-[41px] h-[calc(100vh-41px)]">{sidebar}</div>
        </aside>

        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="fixed inset-0 bg-[#063D32]/30" onClick={() => setMobileOpen(false)} />
            <div className="relative z-10 w-[260px] h-full">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="absolute right-3 top-3 rounded-lg p-1.5 text-[#5B6B65]"
              >
                <X className="h-4 w-4" />
              </button>
              {sidebar}
            </div>
          </div>
        )}

        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex items-center justify-between border-b border-[#DDEEE8] bg-white px-4 py-2.5 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg p-1.5 text-sm font-bold text-[#063D32]"
            >
              <Menu className="h-5 w-5" />
              <span>Demo menyu</span>
            </button>
            <span className="text-xs font-semibold text-[#5B6B65]">CLEANIX Demo</span>
          </div>

          <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>

      {/* Reset Confirmation */}
      <Dialog
        open={confirmReset}
        onOpenChange={setConfirmReset}
        title="Demoni qayta boshlash"
        description="Barcha namunaviy o'zgarishlar boshlang'ich holatga qaytariladi."
      >
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setConfirmReset(false)}>
            Bekor qilish
          </Button>
          <Button
            onClick={() => {
              resetDemo();
              setConfirmReset(false);
            }}
          >
            Tasdiqlash
          </Button>
        </div>
      </Dialog>

      {/* Optional Guided Tour */}
      <Dialog
        open={tourStep !== null}
        onOpenChange={(open) => !open && setTourStep(null)}
        title={tourStep !== null ? tourSteps[tourStep].title : ""}
        description={tourStep !== null ? tourSteps[tourStep].desc : ""}
      >
        <div className="flex items-center justify-between pt-2">
          <Button variant="ghost" size="sm" onClick={() => setTourStep(null)}>
            O&apos;tkazib yuborish
          </Button>
          <div className="flex gap-2">
            {tourStep !== null && tourStep > 0 && (
              <Button variant="outline" size="sm" onClick={() => setTourStep(tourStep - 1)}>
                Orqaga
              </Button>
            )}
            {tourStep !== null && tourStep < tourSteps.length - 1 ? (
              <Button size="sm" onClick={() => setTourStep(tourStep + 1)}>
                Keyingi
              </Button>
            ) : (
              <Button size="sm" onClick={() => setTourStep(null)}>
                Tugatish
              </Button>
            )}
          </div>
        </div>
      </Dialog>
    </div>
  );
}
