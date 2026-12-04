"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ClipboardList, Calendar, Bell, User } from "lucide-react";
import { CleanixLogo } from "@/components/brand/cleanix-logo";
import { cn } from "@/lib/utils";

const items = [
  { href: "/workspace", label: "Asosiy", icon: Home },
  { href: "/workspace/tasks", label: "Vazifalar", icon: ClipboardList },
  { href: "/workspace/schedule", label: "Jadval", icon: Calendar },
  { href: "/workspace/notifications", label: "Xabarlar", icon: Bell },
  { href: "/workspace/profile", label: "Profil", icon: User },
];

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FFFD] text-[#102820] pb-20 md:pb-0">
      <header className="sticky top-0 z-30 border-b border-[#DDEEE8] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1000px] items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/workspace">
            <CleanixLogo size="sm" />
          </Link>
          <nav className="hidden md:flex items-center gap-5" aria-label="Workspace navigation">
            {items.map((it) => {
              const active =
                it.href === "/workspace"
                  ? pathname === "/workspace"
                  : pathname === it.href || pathname.startsWith(`${it.href}/`);
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className={cn(
                    "text-sm font-semibold transition-colors",
                    active ? "text-[#063D32]" : "text-[#5B6B65] hover:text-[#102820]"
                  )}
                >
                  {it.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-[1000px] px-4 py-6 sm:px-6">
        {children}
      </main>

      <nav
        aria-label="Mobile workspace navigation"
        className="fixed bottom-0 inset-x-0 z-40 border-t border-[#DDEEE8] bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="grid grid-cols-5">
          {items.map((it) => {
            const Icon = it.icon;
            const active =
              it.href === "/workspace"
                ? pathname === "/workspace"
                : pathname === it.href || pathname.startsWith(`${it.href}/`);
            return (
              <Link
                key={it.href}
                href={it.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold",
                  active ? "text-[#063D32]" : "text-[#5B6B65]"
                )}
              >
                <Icon className={cn("h-5 w-5", active && "text-[#24CFC8]")} />
                <span>{it.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
