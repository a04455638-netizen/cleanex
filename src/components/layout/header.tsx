"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { CleanixLogo } from "@/components/brand/cleanix-logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Bosh sahifa", href: "#home", upcoming: false },
  { label: "Imkoniyatlar", href: "#features", upcoming: true },
  { label: "Kimlar uchun", href: "#industries", upcoming: true },
  { label: "Qanday ishlaydi", href: "#how-it-works", upcoming: true },
  { label: "Tariflar", href: "#pricing", upcoming: true },
  { label: "Bog‘lanish", href: "#contact", upcoming: true },
];

export interface HeaderProps {
  onOpenDemo: () => void;
}

export function Header({ onOpenDemo }: HeaderProps) {
  const [lang, setLang] = React.useState<"UZ" | "RU">("UZ");
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#DDEEE8] bg-white/95 backdrop-blur-md">
      {/* Top Utility Bar */}
      <div className="border-b border-[#F1FAF7]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3.5">
            <Link href="#home" aria-label="CLEANIX Bosh sahifa">
              <CleanixLogo size="md" />
            </Link>
            <span className="hidden h-5 w-px bg-[#DDEEE8] md:inline-block" />
            <p className="hidden text-xs font-medium text-[#5B6B65] md:block">
              Tozalik biznesi uchun aqlli platforma
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <div
              role="group"
              aria-label="Tilni tanlash"
              className="inline-flex items-center rounded-full border border-[#DDEEE8] bg-[#F8FFFD] p-0.5"
            >
              {(["UZ", "RU"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer",
                    lang === code
                      ? "bg-[#063D32] text-white"
                      : "text-[#5B6B65] hover:text-[#102820]"
                  )}
                >
                  {code}
                </button>
              ))}
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <Button variant="outline" size="sm" onClick={onOpenDemo}>
                Demo olish
              </Button>
              <Link href="/login">
                <Button variant="secondary" size="sm">
                  Kirish
                </Button>
              </Link>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Menyuni ochish"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DDEEE8] bg-white text-[#063D32] md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (Desktop) */}
      <nav
        aria-label="Asosiy navigatsiya"
        className="hidden md:block bg-white"
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-2.5 sm:px-6">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#102820] transition-colors hover:text-[#24CFC8]"
                >
                  <span>{item.label}</span>
                  {item.upcoming && (
                    <span className="rounded-full bg-[#E9FBF6] px-1.5 py-0.5 text-[10px] font-semibold text-[#063D32] opacity-80 group-hover:opacity-100">
                      Tez kunda
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <span className="text-xs font-medium text-[#5B6B65]">
            O&apos;zbekiston bo&apos;ylab SaaS yechim
          </span>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DDEEE8] bg-white px-4 py-4 md:hidden">
          <p className="mb-3 text-xs font-medium text-[#5B6B65]">
            Tozalik biznesi uchun aqlli platforma
          </p>
          <ul className="space-y-1.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[#102820] hover:bg-[#F8FFFD]"
                >
                  <span>{item.label}</span>
                  {item.upcoming && (
                    <span className="rounded-full bg-[#E9FBF6] px-2 py-0.5 text-[10px] font-semibold text-[#063D32]">
                      Tez kunda
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#F1FAF7] pt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setMobileOpen(false);
                onOpenDemo();
              }}
            >
              Demo olish
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setMobileOpen(false);
                onOpenDemo();
              }}
            >
              Kirish
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
