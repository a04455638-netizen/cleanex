"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ClipboardList, PlusCircle, Bell, User } from "lucide-react";
import { CleanixLogo } from "@/components/brand/cleanix-logo";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/portal", label: "Bosh sahifa", icon: Home },
  { href: "/portal/orders", label: "Buyurtmalar", icon: ClipboardList },
  { href: "/portal/orders/new", label: "Yangi buyurtma", icon: PlusCircle },
  { href: "/portal/notifications", label: "Xabarnomalar", icon: Bell },
  { href: "/portal/profile", label: "Profil", icon: User },
];

export function PortalShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [locale, setLocale] = React.useState<"uz" | "ru">("uz");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FFFD] text-[#102820] pb-20 md:pb-0">
      <header className="sticky top-0 z-30 border-b border-[#DDEEE8] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/portal" aria-label="CLEANIX Mijoz portali">
            <CleanixLogo size="sm" />
          </Link>

          <nav className="hidden md:flex items-center gap-5" aria-label="Portal navigation">
            {navItems.map((item) => {
              const active =
                item.href === "/portal"
                  ? pathname === "/portal"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-sm font-semibold transition-colors",
                    active ? "text-[#063D32]" : "text-[#5B6B65] hover:text-[#102820]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="inline-flex items-center rounded-full border border-[#DDEEE8] bg-[#F8FFFD] p-0.5">
            {(["uz", "ru"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase cursor-pointer",
                  locale === code ? "bg-[#063D32] text-white" : "text-[#5B6B65]"
                )}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-[1100px] px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile portal navigation"
        className="fixed bottom-0 inset-x-0 z-40 border-t border-[#DDEEE8] bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="grid grid-cols-5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/portal"
                ? pathname === "/portal"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold",
                  active ? "text-[#063D32]" : "text-[#5B6B65]"
                )}
              >
                <Icon className={cn("h-5 w-5", active && "text-[#24CFC8]")} />
                <span className="truncate max-w-[68px]">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
