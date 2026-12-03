import * as React from "react";
import { Zap, Calculator, Users, LineChart } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Tezkor buyurtmalar",
    description: "Bir necha soniyada yangi buyurtma rasmiylashtirish",
  },
  {
    icon: Calculator,
    title: "Aniq hisob-kitob",
    description: "Kv.m, dona va kg bo'yicha avtomatik narxlash",
  },
  {
    icon: Users,
    title: "Mijozlar nazorati",
    description: "Har bir mijoz va buyurtmalar tarixi bitta bazada",
  },
  {
    icon: LineChart,
    title: "Biznes analitikasi",
    description: "Kunlik tushum, xarajat va foyda ko'rsatkichlari",
  },
];

export function QuickBenefits() {
  return (
    <section className="border-y border-[#DDEEE8] bg-[#F8FFFD]">
      <div className="mx-auto grid max-w-[1200px] divide-y divide-[#DDEEE8] px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x">
        {benefits.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-3.5 py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#063D32] border border-[#DDEEE8] shadow-xs">
                <Icon className="h-5 w-5 text-[#24CFC8]" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#102820]">{item.title}</h2>
                <p className="mt-0.5 text-xs leading-relaxed text-[#5B6B65]">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
