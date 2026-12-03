"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Layers, ShieldCheck, BarChart3 } from "lucide-react";
import { CleanixLogo } from "@/components/brand/cleanix-logo";
import { type AuthLocale } from "@/i18n/auth";
import { cn } from "@/lib/utils";

export function AuthShell({
  locale,
  onLocaleChange,
  children,
}: {
  locale: AuthLocale;
  onLocaleChange: (loc: AuthLocale) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-white text-[#102820]">
      {/* Left Column: Form */}
      <div className="lg:col-span-6 flex flex-col justify-between px-4 py-6 sm:px-10 lg:px-14">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="CLEANIX Bosh sahifa">
            <CleanixLogo size="md" />
          </Link>
          <div className="inline-flex items-center rounded-full border border-[#DDEEE8] bg-[#F8FFFD] p-0.5">
            {(["uz", "ru"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onLocaleChange(code)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-bold uppercase transition-colors cursor-pointer",
                  locale === code
                    ? "bg-[#063D32] text-white"
                    : "text-[#5B6B65] hover:text-[#102820]"
                )}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-md py-10">{children}</div>

        <p className="text-xs text-[#5B6B65]">
          © 2026 CLEANIX • Tozalik biznesi uchun aqlli SaaS platforma
        </p>
      </div>

      {/* Right Column: Branded Mint-Turquoise Composition */}
      <div className="hidden lg:flex lg:col-span-6 flex-col justify-center bg-gradient-to-br from-[#E9FBF6] via-[#D6F7ED] to-[#F8FFFD] p-12 border-l border-[#DDEEE8]">
        <div className="mx-auto max-w-md space-y-6">
          <div className="rounded-3xl border border-[#DDEEE8] bg-white p-6 shadow-[0_20px_50px_-12px_rgba(6,61,50,0.12)]">
            <div className="flex items-center justify-between border-b border-[#F1FAF7] pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#24CFC8]">
                CLEANIX SaaS
              </span>
              <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-bold text-[#065F46]">
                Multi-tenant
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#F8FFFD] p-3.5 border border-[#DDEEE8]">
                <Layers className="h-5 w-5 text-[#063D32]" />
                <p className="mt-2 text-xs font-bold text-[#102820]">Buyurtmalar</p>
                <p className="text-[11px] text-[#5B6B65]">Avtomatik hisob-kitob</p>
              </div>
              <div className="rounded-2xl bg-[#063D32] p-3.5 text-white">
                <BarChart3 className="h-5 w-5 text-[#38E0C4]" />
                <p className="mt-2 text-xs font-bold">Analitika</p>
                <p className="text-[11px] text-[#A7F3D0]">Real vaqtda nazorat</p>
              </div>
            </div>
          </div>

          <ul className="space-y-3 text-sm font-semibold text-[#063D32]">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
              <span>Har bir kompaniya uchun izolyatsiya qilingan ma&apos;lumotlar</span>
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#10B981]" />
              <span>Xavfsiz rol va ruxsatlar tizimi</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
