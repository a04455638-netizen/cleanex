"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Layers,
  UserCheck,
  Truck,
  Wallet,
  Receipt,
  BarChart3,
  Bell,
  Settings,
  HelpCircle,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  Search,
  LogOut,
  Building2,
} from "lucide-react";
import { CleanixLogo } from "@/components/brand/cleanix-logo";
import { dashboardDictionary, type DashboardLocale } from "@/i18n/dashboard";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { cn } from "@/lib/utils";

const roleLabels: Record<string, string> = {
  company_owner: "Kompaniya egasi",
  manager: "Menejer",
  operator: "Operator",
  cleaning_employee: "Tozalash xodimi",
  courier: "Kuryer",
  customer: "Mijoz",
};

export interface DashboardShellProps {
  userName: string;
  companyName: string;
  role: string;
  hasMultipleCompanies?: boolean;
  children: React.ReactNode;
}

export function DashboardShell({
  userName,
  companyName,
  role,
  hasMultipleCompanies = false,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [locale, setLocale] = React.useState<DashboardLocale>("uz");
  const [searchQuery, setSearchQuery] = React.useState("");
  const t = dashboardDictionary[locale];

  async function handleSignOut() {
    if (isSupabaseConfigured()) {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut();
    }
    router.push("/login");
    router.refresh();
  }

  const canViewFinance = role === "company_owner" || role === "manager";

  const navGroups = [
    {
      label: t.groups.overview,
      items: [{ href: "/dashboard", label: t.nav.dashboard, icon: LayoutDashboard }],
    },
    {
      label: t.groups.operations,
      items: [
        { href: "/dashboard/orders", label: t.nav.orders, icon: ClipboardList },
        { href: "/dashboard/customers", label: t.nav.customers, icon: Users },
        { href: "/dashboard/services", label: t.nav.services, icon: Layers },
        { href: "/dashboard/employees", label: t.nav.employees, icon: UserCheck },
        { href: "/dashboard/deliveries", label: t.nav.deliveries, icon: Truck },
      ],
    },
    ...(canViewFinance
      ? [
          {
            label: t.groups.finance,
            items: [
              { href: "/dashboard/finance", label: t.nav.finance, icon: Wallet },
              { href: "/dashboard/expenses", label: t.nav.expenses, icon: Receipt },
              { href: "/dashboard/analytics", label: t.nav.analytics, icon: BarChart3 },
            ],
          },
        ]
      : []),
    {
      label: t.groups.system,
      items: [
        { href: "/dashboard/notifications", label: t.nav.notifications, icon: Bell },
        { href: "/dashboard/settings", label: t.nav.settings, icon: Settings },
        { href: "/dashboard/help", label: t.nav.help, icon: HelpCircle },
      ],
    },
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-[#DDEEE8]">
      <div className="p-4 space-y-6 overflow-y-auto">
        <div className="flex items-center justify-between">
          <Link href="/dashboard">
            <CleanixLogo variant={collapsed ? "icon" : "horizontal"} size="sm" />
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label="Toggle sidebar"
            className="hidden lg:inline-flex rounded-lg p-1.5 text-[#5B6B65] hover:bg-[#F8FFFD] cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        {!collapsed && (
          <div className="rounded-xl border border-[#DDEEE8] bg-[#F8FFFD] px-3 py-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B65]">
              Faol kompaniya
            </p>
            <p className="mt-0.5 truncate text-sm font-bold text-[#063D32]">
              {companyName}
            </p>
          </div>
        )}

        <nav className="space-y-5" aria-label="Dashboard navigation">
          {navGroups.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <p className="mb-1.5 px-2.5 text-[10px] font-bold uppercase tracking-wider text-[#768881]">
                  {group.label}
                </p>
              )}
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    item.href === "/dashboard"
                      ? pathname === "/dashboard"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-semibold transition-colors",
                          active
                            ? "bg-[#E9FBF6] text-[#063D32]"
                            : "text-[#5B6B65] hover:bg-[#F8FFFD] hover:text-[#102820]"
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-4 w-4 shrink-0",
                            active ? "text-[#063D32]" : "text-[#768881]"
                          )}
                        />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom User & Company Area */}
      <div className="border-t border-[#DDEEE8] p-3 space-y-2">
        {!collapsed && (
          <div className="px-2 py-1">
            <p className="truncate text-xs font-bold text-[#102820]">{userName}</p>
            <p className="truncate text-[11px] text-[#5B6B65]">
              {roleLabels[role] ?? role}
            </p>
          </div>
        )}
        <div className="flex items-center gap-1.5">
          {hasMultipleCompanies && !collapsed && (
            <Link
              href="/select-company"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#DDEEE8] px-2.5 py-1.5 text-xs font-semibold text-[#063D32] hover:bg-[#F8FFFD]"
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>Almashtirish</span>
            </Link>
          )}
          <button
            type="button"
            onClick={handleSignOut}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-[#DDEEE8] px-2.5 py-1.5 text-xs font-semibold text-[#5B6B65] hover:bg-[#FEF2F2] hover:text-[#991B1B] cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            {!collapsed && <span>Chiqish</span>}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8FFFD] text-[#102820]">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden lg:block shrink-0 transition-all duration-200",
          collapsed ? "w-[72px]" : "w-[250px]"
        )}
      >
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#063D32]/30"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-[260px] h-full">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="absolute right-3 top-3 rounded-lg p-1.5 text-[#5B6B65]"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[#DDEEE8] bg-white/95 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-lg p-1.5 text-[#063D32] hover:bg-[#F8FFFD] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  router.push(`/dashboard/orders?q=${encodeURIComponent(searchQuery.trim())}`);
                }
              }}
              className="hidden sm:flex items-center gap-2 rounded-xl border border-[#DDEEE8] bg-[#F8FFFD] px-3 py-1 text-xs text-[#102820]"
            >
              <Search className="h-3.5 w-3.5 text-[#768881]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buyurtma qidirish..."
                className="w-44 bg-transparent text-xs focus:outline-none placeholder:text-[#768881]"
              />
            </form>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center rounded-full border border-[#DDEEE8] bg-[#F8FFFD] p-0.5">
              {(["uz", "ru"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-bold uppercase cursor-pointer",
                    locale === code ? "bg-[#063D32] text-white" : "text-[#5B6B65]"
                  )}
                >
                  {code}
                </button>
              ))}
            </div>
            <Link
              href="/dashboard/notifications"
              aria-label="Xabarnomalar"
              className="rounded-full border border-[#DDEEE8] p-2 text-[#5B6B65] hover:bg-[#F8FFFD]"
            >
              <Bell className="h-4 w-4" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
