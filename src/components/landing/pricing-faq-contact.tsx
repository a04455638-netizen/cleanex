"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CleanixLogo } from "@/components/brand/cleanix-logo";
import { accordionVariants } from "@/lib/motion";

const plans = [
  {
    name: "Start",
    price: "Bepul sinov",
    description: "Kichik gilam yuvish sexlari va yangi boshlayotgan jamoalar uchun.",
    features: [
      "Oyiga 150 tagacha buyurtma",
      "Avtomatik narx kalkulyatori",
      "Mijozlar bazasi",
      "Asosiy hisobotlar",
    ],
    featured: false,
  },
  {
    name: "Biznes",
    price: "Kelishilgan holda",
    description: "Faol o'sayotgan klining va gilam yuvish kompaniyalari uchun.",
    features: [
      "Cheksiz buyurtmalar",
      "Kuryerlar va xodimlar nazorati",
      "Ichki xabarnomalar tizimi",
      "Kengaytirilgan moliya analitikasi",
    ],
    featured: true,
  },
  {
    name: "Korporativ",
    price: "Individual",
    description: "Ko'p filialli yirik tozalik tarmoqlari uchun maxsus yechim.",
    features: [
      "Ko'p filialli boshqaruv",
      "Maxsus integratsiyalar",
      "Shaxsiy menejer yordami",
      "Jamoani o'qitish xizmati",
    ],
    featured: false,
  },
];

const faqs = [
  {
    q: "CLEANIX qaysi turdagi bizneslar uchun mos keladi?",
    a: "Gilam yuvish, parda yuvish, yumshoq mebel va matras tozalash, kimyoviy tozalash hamda professional klining kompaniyalari uchun maxsus ishlab chiqilgan.",
  },
  {
    q: "Tizimdan foydalanish uchun maxsus uskuna kerakmi?",
    a: "Yo'q. CLEANIX brauzer orqali kompyuter, planshet va smartfonda ishlaydi. Hech qanday qo'shimcha server o'rnatish shart emas.",
  },
  {
    q: "O'zbek va rus tillarida ishlash imkoniyati bormi?",
    a: "Ha, platforma O'zbek (Lotin) va Rus tillarini to'liq qo'llab-quvvatlaydi.",
  },
  {
    q: "Ma'lumotlarimiz xavfsizligi qanday ta'minlanadi?",
    a: "Har bir kompaniya ma'lumotlari alohida izolyatsiya qilingan holda saqlanadi va boshqa kompaniyalar uchun mutlaqo ko'rinmaydi.",
  },
];

export function PricingSection({ onOpenDemo }: { onOpenDemo: () => void }) {
  return (
    <section id="pricing" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-[#24CFC8]">
            TARIFLAR
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#063D32] sm:text-4xl">
            Biznesingiz hajmiga mos tarifni tanlang
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between rounded-3xl border p-7 ${
                plan.featured
                  ? "border-[#24CFC8] bg-[#F8FFFD] shadow-[0_16px_40px_-10px_rgba(6,61,50,0.12)]"
                  : "border-[#DDEEE8] bg-white"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-extrabold text-[#063D32]">{plan.name}</h3>
                  {plan.featured && (
                    <span className="rounded-full bg-[#38E0C4] px-3 py-1 text-xs font-bold text-[#063D32]">
                      Tavsiya etiladi
                    </span>
                  )}
                </div>
                <p className="mt-3 text-2xl font-extrabold text-[#102820]">{plan.price}</p>
                <p className="mt-2 text-sm text-[#5B6B65]">{plan.description}</p>
                <ul className="mt-6 space-y-3 border-t border-[#DDEEE8] pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-[#102820]">
                      <Check className="h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Button
                variant={plan.featured ? "primary" : "outline"}
                className="mt-8 w-full"
                onClick={onOpenDemo}
              >
                Demo so&apos;rash
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-[#DDEEE8] bg-[#F8FFFD] py-16 sm:py-20">
      <div className="mx-auto max-w-[820px] px-4 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#24CFC8]">
            SAVOL-JAVOBLAR
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#063D32] sm:text-4xl">
            Ko&apos;p so&apos;raladigan savollar
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-[#DDEEE8] bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left font-bold text-[#102820] hover:bg-[#F8FFFD] cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#5B6B65] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      variants={accordionVariants}
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      className="overflow-hidden"
                    >
                      <p className="border-t border-[#F1FAF7] px-5 py-4 text-sm leading-relaxed text-[#5B6B65]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactCtaAndFooter({ onOpenDemo }: { onOpenDemo: () => void }) {
  return (
    <>
      <section id="contact" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-[#063D32] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Tozalik biznesingizni tizimlashtirishga tayyormisiz?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#A7F3D0]">
              Demo so&apos;rov qoldiring — CLEANIX mutaxassislari platforma imkoniyatlarini
              sizning biznesingiz misolida ko&apos;rsatib berishadi.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" variant="primary" onClick={onOpenDemo}>
                Bepul demo olish
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#DDEEE8] bg-[#F8FFFD] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <CleanixLogo size="sm" />
          <p className="text-xs text-[#5B6B65]">
            © 2026 CLEANIX. Tozalik biznesi uchun aqlli SaaS platforma.
          </p>
        </div>
      </footer>
    </>
  );
}
