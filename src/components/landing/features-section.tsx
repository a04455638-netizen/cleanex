"use client";

import * as React from "react";
import {
  ClipboardList,
  Calculator,
  Database,
  UserCheck,
  Truck,
  BarChart3,
  Send,
} from "lucide-react";
import { StatusBadge } from "@/components/ui/badge";

export function FeaturesSection() {
  return (
    <section id="features" className="border-t border-[#DDEEE8] bg-[#F8FFFD] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#24CFC8]">
              PLATFORMA IMKONIYATLARI
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#063D32] sm:text-4xl">
              Biznesingiz uchun barcha imkoniyatlar bir joyda
            </h2>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-[#DDEEE8] bg-white px-3 py-1 text-xs font-semibold text-[#5B6B65]">
            Barcha ko&apos;rsatkichlar namuna (Demo)
          </span>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-6">
          {/* 1. Smart CRM & 2. Order Management (Wide) */}
          <div className="min-w-0 md:col-span-4 rounded-3xl border border-[#DDEEE8] bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2.5 text-[#063D32]">
              <ClipboardList className="h-5 w-5 text-[#24CFC8]" />
              <h3 className="text-lg font-bold">Smart CRM va Buyurtmalar boshqaruvi</h3>
            </div>
            <p className="mt-1.5 text-sm text-[#5B6B65]">
              Har bir buyurtma holatini qabuldan yetkazib berishgacha real vaqtda kuzating.
            </p>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD]">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#DDEEE8] text-[#5B6B65]">
                  <tr>
                    <th className="px-4 py-2.5 font-bold">ID (Namuna)</th>
                    <th className="px-4 py-2.5 font-bold">Mijoz</th>
                    <th className="px-4 py-2.5 font-bold">Xizmat</th>
                    <th className="px-4 py-2.5 font-bold">Holat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDEEE8]/60 bg-white">
                  <tr>
                    <td className="px-4 py-2.5 font-mono font-semibold">#CL-204</td>
                    <td className="px-4 py-2.5">Sardor Alimov</td>
                    <td className="px-4 py-2.5">Gilam (20 m²)</td>
                    <td className="px-4 py-2.5"><StatusBadge status="active" /></td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono font-semibold">#CL-203</td>
                    <td className="px-4 py-2.5">Nilufar Karimova</td>
                    <td className="px-4 py-2.5">Parda (7 kg)</td>
                    <td className="px-4 py-2.5"><StatusBadge status="completed" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. Automatic Pricing Calculator */}
          <div className="md:col-span-2 rounded-3xl border border-[#DDEEE8] bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2.5 text-[#063D32]">
              <Calculator className="h-5 w-5 text-[#24CFC8]" />
              <h3 className="text-lg font-bold">Avtomatik kalkulyator</h3>
            </div>
            <p className="mt-1.5 text-sm text-[#5B6B65]">
              O&apos;lcham va tarif bo&apos;yicha xatosiz hisob-kitob.
            </p>
            <div className="mt-5 space-y-2.5 rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD] p-4 text-xs">
              <div className="flex justify-between text-[#5B6B65]">
                <span>Gilam o&apos;lchami:</span>
                <span className="font-bold text-[#102820]">3m × 4m (12 m²)</span>
              </div>
              <div className="flex justify-between text-[#5B6B65]">
                <span>Tarif (Namuna):</span>
                <span className="font-bold text-[#102820]">18 000 so&apos;m</span>
              </div>
              <div className="border-t border-[#DDEEE8] pt-2 flex justify-between text-sm font-extrabold text-[#063D32]">
                <span>Jami:</span>
                <span>216 000 so&apos;m</span>
              </div>
            </div>
          </div>

          {/* 4. Customer Database */}
          <div className="md:col-span-2 rounded-3xl border border-[#DDEEE8] bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2.5 text-[#063D32]">
              <Database className="h-5 w-5 text-[#24CFC8]" />
              <h3 className="text-base font-bold">Mijozlar bazasi</h3>
            </div>
            <p className="mt-1.5 text-xs text-[#5B6B65]">
              Manzil, telefon va oldingi buyurtmalar tarixi.
            </p>
            <div className="mt-4 rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD] p-3.5 text-xs">
              <p className="font-bold text-[#102820]">Dilnoza Rustamova (Namuna)</p>
              <p className="text-[#5B6B65]">Chilonzor, 9-kvartal • 4 ta buyurtma</p>
            </div>
          </div>

          {/* 5. Employee & 6. Courier Management */}
          <div className="md:col-span-2 rounded-3xl border border-[#DDEEE8] bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2.5 text-[#063D32]">
              <Truck className="h-5 w-5 text-[#24CFC8]" />
              <h3 className="text-base font-bold">Xodimlar va Kuryerlar</h3>
            </div>
            <p className="mt-1.5 text-xs text-[#5B6B65]">
              Marshrutlar, vazifalar va KPI nazorati.
            </p>
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD] p-3.5 text-xs">
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-[#10B981]" />
                <span className="font-bold text-[#102820]">Kuryer #2 (Namuna)</span>
              </div>
              <span className="font-semibold text-[#063D32]">6/8 yetkazildi</span>
            </div>
          </div>

          {/* 7. Financial Analytics & 8. Telegram */}
          <div className="md:col-span-2 rounded-3xl border border-[#DDEEE8] bg-[#063D32] p-6 text-white shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BarChart3 className="h-5 w-5 text-[#38E0C4]" />
                <h3 className="text-base font-bold">Moliya &amp; Telegram</h3>
              </div>
              <Send className="h-4 w-4 text-[#38E0C4]" />
            </div>
            <p className="mt-1.5 text-xs text-[#A7F3D0]">
              Kunlik tushum hisoboti va Telegram-bot orqali tezkor xabarnomalar.
            </p>
            <div className="mt-4 rounded-2xl bg-white/10 p-3.5 text-xs">
              <p className="text-[#A7F3D0]">Oylik tushum (Namuna)</p>
              <p className="mt-0.5 text-xl font-extrabold text-white">48.5M so&apos;m</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
