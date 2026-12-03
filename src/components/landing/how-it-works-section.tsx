import * as React from "react";

const steps = [
  {
    num: "01",
    title: "Kompaniyangizni ro‘yxatdan o‘tkazing",
    description:
      "Bir necha daqiqada kompaniya profilini yarating va jamoangiz a'zolarini qo'shing.",
  },
  {
    num: "02",
    title: "Xizmatlar va narxlarni sozlang",
    description:
      "Gilam, parda, mebel yoki kimyoviy tozalash tariflarini m², kg yoki dona bo'yicha kiriting.",
  },
  {
    num: "03",
    title: "Buyurtmalarni qabul qiling",
    description:
      "Telefon, sayt yoki Telegram orqali kelgan buyurtmalarni yagona tizimga kiriting.",
  },
  {
    num: "04",
    title: "Biznesingizni nazorat qiling",
    description:
      "Yuvish jarayoni, kuryerlar yetkazib berishi va kunlik tushumni real vaqtda kuzating.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-[#24CFC8]">
            ISHLASH TARTIBI
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#063D32] sm:text-4xl">
            CLEANIX bilan ishlash juda oson
          </h2>
          <p className="mt-3 text-base text-[#5B6B65]">
            Murakkab sozlamalarsiz, atigi 4 ta oddiy qadamda biznesingizni raqamlashtiring.
          </p>
        </div>

        <div className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-7 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#38E0C4] via-[#24CFC8] to-[#DDEEE8]"
          />

          {steps.map((step) => (
            <div key={step.num} className="relative flex flex-col items-start md:items-center md:text-center">
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#38E0C4] text-lg font-extrabold text-[#063D32] shadow-sm">
                {step.num}
              </div>
              <h3 className="mt-5 text-base font-bold text-[#102820]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5B6B65]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
