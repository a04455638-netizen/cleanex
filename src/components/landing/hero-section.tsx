"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  CheckCircle2,
  ArrowRight,
  Play,
  Layers,
  Sparkles,
  Truck,
  BarChart3,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import {
  revealUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "@/lib/motion";

export interface HeroSectionProps {
  onOpenDemo: () => void;
}

const heroBenefits = [
  "Buyurtmalar nazorati",
  "Avtomatik hisob-kitob",
  "Yagona boshqaruv tizimi",
];

export function HeroSection({ onOpenDemo }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Soft Mint-Turquoise Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,224,196,0.18)_0%,rgba(36,207,200,0.06)_50%,transparent_75%)] blur-2xl"
      />

      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6"
        >
          <motion.div variants={staggerItemVariants}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DDEEE8] bg-[#F8FFFD] px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#063D32] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#38E0C4]" />
              TOZALIK BIZNESI UCHUN RAQAMLI YECHIM
            </span>
          </motion.div>

          <motion.h1
            variants={staggerItemVariants}
            className="mt-5 text-4xl font-extrabold tracking-tight text-[#102820] sm:text-5xl lg:text-[52px] lg:leading-[1.12]"
          >
            Tozalik biznesingizni{" "}
            <span className="text-[#063D32] underline decoration-[#38E0C4] decoration-4 underline-offset-4">
              yangi bosqichga
            </span>{" "}
            olib chiqing.
          </motion.h1>

          <motion.p
            variants={staggerItemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#5B6B65] sm:text-lg"
          >
            Buyurtmalar, mijozlar, xodimlar va daromadlaringizni yagona aqlli
            platformada boshqaring.
          </motion.p>

          <motion.div
            variants={staggerItemVariants}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link href="/register">
              <Button size="lg">
                Bepul boshlash
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button variant="outline" size="lg">
                <Play className="h-4 w-4 fill-[#063D32] text-[#063D32]" />
                Demoni ko‘rish
              </Button>
            </Link>
          </motion.div>

          <motion.ul
            variants={staggerItemVariants}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#F1FAF7] pt-6"
          >
            {heroBenefits.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#102820]"
              >
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* RIGHT COLUMN: Organic Mint Shape + Dashboard & Service Visuals */}
        <motion.div
          variants={revealUpVariants}
          initial="hidden"
          animate="visible"
          className="relative lg:col-span-6"
        >
          {/* Large Soft Organic Mint-Turquoise Shape */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[40px] bg-gradient-to-br from-[#E9FBF6] via-[#D8F8EE] to-[#F8FFFD]"
          />

          {/* Main Dashboard Frame */}
          <div className="relative rounded-3xl border border-[#DDEEE8] bg-white p-4 sm:p-5 shadow-[0_20px_50px_-12px_rgba(6,61,50,0.14)]">
            {/* Window Top Bar */}
            <div className="flex items-center justify-between border-b border-[#F1FAF7] pb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#DDEEE8]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#DDEEE8]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#38E0C4]" />
              </div>
              <span className="rounded-full bg-[#F8FFFD] px-2.5 py-0.5 text-[11px] font-semibold text-[#5B6B65] border border-[#DDEEE8]">
                Namuna ma&apos;lumotlar (Demo)
              </span>
            </div>

            {/* Dashboard Metrics */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD] p-3">
                <div className="flex items-center justify-between text-[#5B6B65]">
                  <span className="text-[11px] font-semibold">Bugungi</span>
                  <Layers className="h-3.5 w-3.5 text-[#063D32]" />
                </div>
                <p className="mt-1.5 text-lg font-extrabold text-[#063D32]">42 ta</p>
                <p className="text-[11px] font-medium text-[#10B981]">Buyurtmalar</p>
              </div>
              <div className="rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD] p-3">
                <div className="flex items-center justify-between text-[#5B6B65]">
                  <span className="text-[11px] font-semibold">Jarayonda</span>
                  <Clock className="h-3.5 w-3.5 text-[#063D32]" />
                </div>
                <p className="mt-1.5 text-lg font-extrabold text-[#063D32]">18 ta</p>
                <p className="text-[11px] font-medium text-[#5B6B65]">Yuvish sexi</p>
              </div>
              <div className="rounded-2xl border border-[#DDEEE8] bg-[#063D32] p-3 text-white">
                <div className="flex items-center justify-between text-[#A7F3D0]">
                  <span className="text-[11px] font-semibold">Tushum</span>
                  <BarChart3 className="h-3.5 w-3.5 text-[#38E0C4]" />
                </div>
                <p className="mt-1.5 text-lg font-extrabold">8.4M</p>
                <p className="text-[11px] font-medium text-[#38E0C4]">so&apos;m (Demo)</p>
              </div>
            </div>

            {/* Active Orders List */}
            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between rounded-2xl border border-[#DDEEE8] bg-white p-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E9FBF6] text-[#063D32]">
                    <Layers className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#102820]">
                      Gilam yuvish • 24 m²
                    </p>
                    <p className="text-[11px] text-[#5B6B65]">#CL-1042 • Chilonzor</p>
                  </div>
                </div>
                <StatusBadge status="active" />
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-[#DDEEE8] bg-white p-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E9FBF6] text-[#063D32]">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#102820]">
                      Parda va tyul • 8 kg
                    </p>
                    <p className="text-[11px] text-[#5B6B65]">#CL-1041 • Yunusobod</p>
                  </div>
                </div>
                <StatusBadge status="completed" />
              </div>
            </div>
          </div>

          {/* Floating Courier Status Card */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 flex items-center gap-3 rounded-2xl border border-[#DDEEE8] bg-white px-4 py-3 shadow-[0_12px_28px_-6px_rgba(6,61,50,0.14)]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#38E0C4] text-[#063D32]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#102820]">Kuryer yo&apos;lda</p>
              <p className="text-[11px] text-[#5B6B65]">Yetkazib berish: 14:30</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
