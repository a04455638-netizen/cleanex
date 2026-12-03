"use client";

import * as React from "react";
import { motion } from "motion/react";
import {
  Layers,
  Sparkles,
  Sofa,
  BedDouble,
  Droplets,
  Building2,
  ArrowUpRight,
} from "lucide-react";
import { staggerContainerVariants, staggerItemVariants } from "@/lib/motion";

const industries = [
  {
    title: "Gilam yuvish",
    description:
      "Kv.m bo'yicha avtomatik o'lchov, QR-kod belgilash va sex jarayonlarini to'liq nazorat qilish.",
    icon: Layers,
    accent: "from-[#E9FBF6] to-[#D1F7EC]",
    tag: "m² hisob-kitob",
  },
  {
    title: "Parda yuvish",
    description:
      "Yechib olish, nozik yuvish, dazmollash va joyiga ilib berish bosqichlarini aniq rejalashtirish.",
    icon: Sparkles,
    accent: "from-[#F0F9FF] to-[#E0F2FE]",
    tag: "Kg / dona",
  },
  {
    title: "Yumshoq mebel tozalash",
    description:
      "Joyida xizmat ko'rsatish brigadalari, material turi va murakkablik darajasi bo'yicha narxlash.",
    icon: Sofa,
    accent: "from-[#ECFDF5] to-[#D1FAE5]",
    tag: "Joyida xizmat",
  },
  {
    title: "Matras tozalash",
    description:
      "O'lcham va chuqur antibakterial ishlov berish xizmatlari uchun tayyor tarif shablonlari.",
    icon: BedDouble,
    accent: "from-[#F8FFFD] to-[#E9FBF6]",
    tag: "Standart tarif",
  },
  {
    title: "Kimyoviy tozalash",
    description:
      "Buyurtmalarni qabul qilish, dog'larni qayd etish va tayyor bo'lish muddatini SMS/Telegramda yuborish.",
    icon: Droplets,
    accent: "from-[#F0FDFA] to-[#CCFBF1]",
    tag: "Tezkor qabul",
  },
  {
    title: "Cleaning kompaniyalari",
    description:
      "Ofis va xonadonlarni tozalash jamoalari, smenalar, chek-listlar va oylik abonementlar boshqaruvi.",
    icon: Building2,
    accent: "from-[#ECFDF5] to-[#E9FBF6]",
    tag: "Jamoa nazorati",
  },
];

export function IndustriesSection() {
  return (
    <section id="industries" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#24CFC8]">
            YO&apos;NALISHLAR
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#063D32] sm:text-4xl">
            Tozalik sohasidagi har bir biznes uchun
          </h2>
          <p className="mt-3 text-base text-[#5B6B65]">
            CLEANIX har bir tozalash yo&apos;nalishining o&apos;ziga xos ish jarayonlari va
            narxlash qoidalariga moslashadi.
          </p>
        </div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {industries.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={staggerItemVariants}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DDEEE8] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#24CFC8] hover:shadow-[0_14px_32px_-8px_rgba(6,61,50,0.1)]"
              >
                <div>
                  <div
                    className={`mb-5 flex h-28 items-center justify-between rounded-2xl bg-gradient-to-br ${item.accent} p-5 border border-[#DDEEE8]/60`}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#063D32] shadow-xs transition-transform group-hover:scale-105">
                      <Icon className="h-6 w-6 text-[#063D32]" />
                    </div>
                    <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#063D32] border border-[#DDEEE8]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#102820] flex items-center justify-between">
                    <span>{item.title}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#5B6B65] opacity-0 transition-all group-hover:opacity-100 group-hover:text-[#24CFC8]" />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6B65]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
