import * as React from "react";
import { CheckCircle2, ShieldCheck, TrendingUp, Clock } from "lucide-react";
import { TrustCard } from "@/components/ui/card";

const benefitPoints = [
  "Yo‘qolgan buyurtmalarni kamaytirish",
  "Qo‘lda hisoblash xatolarini bartaraf etish",
  "Kuryer va xodimlar ishini shaffof nazorat qilish",
  "Mijozlarga tezkor va sifatli xizmat ko‘rsatish",
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="border-t border-[#DDEEE8] bg-[#F8FFFD] py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left Visual Composition */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-3xl border border-[#DDEEE8] bg-white p-6 shadow-[0_12px_32px_-8px_rgba(6,61,50,0.08)]">
            <div className="flex items-center justify-between border-b border-[#F1FAF7] pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#24CFC8]">
                  Nazorat paneli (Namuna)
                </p>
                <p className="mt-0.5 text-lg font-extrabold text-[#063D32]">
                  Kunlik samaradorlik
                </p>
              </div>
              <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-[#065F46]">
                Tartibli jarayon
              </span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <TrustCard
                icon={<ShieldCheck className="h-5 w-5 text-[#10B981]" />}
                title="100% qayd etilgan"
                description="Har bir gilam va parda buyurtmasi tizimda saqlanadi."
              />
              <TrustCard
                icon={<Clock className="h-5 w-5 text-[#24CFC8]" />}
                title="Vaqt tejaladi"
                description="Avtomatik narx va chek chiqarish orqali tezkor xizmat."
              />
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#24CFC8]">
            AFZALLIKLAR
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#063D32] sm:text-4xl">
            Kamroq tashvish. Ko‘proq nazorat.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5B6B65]">
            Daftarlar, Excel jadvallari va tarqoq Telegram guruhlaridan voz keching.
            CLEANIX barcha kundalik operatsiyalarni yagona tartibli tizimga keltiradi.
          </p>
          <ul className="mt-6 space-y-3">
            {benefitPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 text-sm font-semibold text-[#102820]"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#10B981]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 inline-flex items-center gap-2 rounded-2xl border border-[#DDEEE8] bg-white px-4 py-3 text-xs font-semibold text-[#063D32]">
            <TrendingUp className="h-4 w-4 text-[#10B981]" />
            <span>Har bir filial va brigada bo&apos;yicha aniq hisobotlar</span>
          </div>
        </div>
      </div>
    </section>
  );
}
