"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Sparkles,
  ShieldCheck,
  Truck,
  Clock,
  Layers,
  BarChart3,
  ChevronDown,
  Plus,
  Search,
  CheckCircle2,
} from "lucide-react";
import { CleanixLogo } from "@/components/brand/cleanix-logo";
import { Button } from "@/components/ui/button";
import { Input, PhoneInput } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Checkbox, Switch } from "@/components/ui/checkbox";
import { Badge, StatusBadge } from "@/components/ui/badge";
import {
  Card,
  ServiceCard,
  StatsCard,
  TrustCard,
  FeatureCard,
} from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Dropdown } from "@/components/ui/dropdown";
import { Tabs } from "@/components/ui/tabs";
import { Tooltip } from "@/components/ui/tooltip";
import { Toast } from "@/components/ui/toast";
import { EmptyState, LoadingState, Skeleton } from "@/components/ui/states";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  revealUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  accordionVariants,
} from "@/lib/motion";

const colorTokens = [
  { name: "Primary Mint", hex: "#38E0C4", textDark: true },
  { name: "Accent Turquoise", hex: "#24CFC8", textDark: true },
  { name: "Deep Green", hex: "#063D32", textDark: false },
  { name: "Emerald Support", hex: "#10B981", textDark: false },
  { name: "Soft Background", hex: "#F8FFFD", textDark: true },
  { name: "Primary Text", hex: "#102820", textDark: false },
  { name: "Secondary Text", hex: "#5B6B65", textDark: false },
  { name: "Border", hex: "#DDEEE8", textDark: true },
];

const faqItems = [
  {
    q: "CLEANIX qanday bizneslar uchun mo'ljallangan?",
    a: "Gilam yuvish, parda yuvish, yumshoq mebel tozalash va professional klining kompaniyalari uchun yagona boshqaruv tizimi.",
  },
  {
    q: "O'zbek va rus tillarida ishlaydimi?",
    a: "Ha, tizim O'zbek (Lotin) tilini asosiy til sifatida, Rus tilini esa ikkinchi til sifatida to'liq qo'llab-quvvatlaydi.",
  },
];

export default function DesignSystemPage() {
  const [switchOn, setSwitchOn] = React.useState(true);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);
  const [showToast, setShowToast] = React.useState(true);

  return (
    <div className="min-h-screen bg-[#F8FFFD] text-[#102820]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#DDEEE8] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <CleanixLogo size="md" />
            <Badge variant="default" className="hidden sm:inline-flex whitespace-nowrap">
              Design System v1.0
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Dropdown
              triggerLabel="Bo'limlar"
              items={[
                { label: "Brand & Ranglar", value: "brand" },
                { label: "Tipografiya", value: "typography" },
                { label: "Komponentlar", value: "components" },
                { label: "Jadval va Motion", value: "motion" },
              ]}
            />
            <Button size="sm" onClick={() => setDialogOpen(true)}>
              Modalni ochish
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] space-y-16 px-4 py-10 sm:px-6 lg:py-14">
        {/* Intro */}
        <motion.section
          variants={revealUpVariants}
          initial="hidden"
          animate="visible"
          className="rounded-3xl border border-[#DDEEE8] bg-white p-6 sm:p-10 shadow-[0_2px_8px_-2px_rgba(6,61,50,0.05)]"
        >
          <Badge variant="primary">Phase 02 — Visual Direction</Badge>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#063D32] sm:text-4xl lg:text-5xl">
            CLEANIX Dizayn Tizimi
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5B6B65] sm:text-lg">
            O&apos;zbekistondagi gilam yuvish, parda yuvish va professional klining
            kompaniyalari uchun toza, ishonchli va zamonaviy SaaS interfeys tizimi.
          </p>
        </motion.section>

        {/* 1. Brand Identity */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-[#063D32]">1. Brend Identifikatsiyasi</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="flex flex-col items-start justify-between gap-4">
              <span className="text-xs font-semibold text-[#5B6B65]">Horizontal (Light bg)</span>
              <CleanixLogo variant="horizontal" tone="dark" size="lg" />
            </Card>
            <Card className="flex flex-col items-start justify-between gap-4 bg-[#063D32] border-[#063D32]">
              <span className="text-xs font-semibold text-[#A7F3D0]">Horizontal (Dark bg)</span>
              <CleanixLogo variant="horizontal" tone="light" size="lg" />
            </Card>
            <Card className="flex flex-col items-start justify-between gap-4">
              <span className="text-xs font-semibold text-[#5B6B65]">Icon-only (Dark)</span>
              <CleanixLogo variant="icon" tone="dark" size="lg" />
            </Card>
            <Card className="flex flex-col items-start justify-between gap-4 bg-[#063D32] border-[#063D32]">
              <span className="text-xs font-semibold text-[#A7F3D0]">Icon-only (Light)</span>
              <CleanixLogo variant="icon" tone="light" size="lg" />
            </Card>
          </div>
        </section>

        {/* 2. Color System */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-[#063D32]">2. Ranglar Tizimi</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {colorTokens.map((c) => (
              <div
                key={c.hex}
                className="overflow-hidden rounded-2xl border border-[#DDEEE8] bg-white"
              >
                <div
                  className="flex h-20 items-end p-3"
                  style={{ backgroundColor: c.hex }}
                >
                  <span
                    className={`font-mono text-xs font-semibold ${
                      c.textDark ? "text-[#102820]" : "text-white"
                    }`}
                  >
                    {c.hex}
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-sm font-bold text-[#102820]">{c.name}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Typography */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-[#063D32]">3. Tipografiya Ierarxiyasi</h2>
          <Card className="space-y-4">
            <div>
              <span className="text-xs font-mono text-[#5B6B65]">Hero Heading — 48px / 800</span>
              <p className="text-4xl font-extrabold tracking-tight text-[#063D32]">
                Gilam va mebel tozalashni avtomatlashtiring
              </p>
            </div>
            <div>
              <span className="text-xs font-mono text-[#5B6B65]">Section Heading — 30px / 700</span>
              <p className="text-3xl font-bold text-[#102820]">
                Buyurtmalar, kuryerlar va moliya bitta joyda
              </p>
            </div>
            <div>
              <span className="text-xs font-mono text-[#5B6B65]">Body Text (Uzbek &amp; Russian) — 16px / 400</span>
              <p className="text-base text-[#5B6B65]">
                Har bir buyurtma qabul qilinganidan boshlab yetkazib berilgunga qadar real vaqtda
                nazorat qilinadi. Все заказы отслеживаются в режиме реального времени.
              </p>
            </div>
          </Card>
        </section>

        {/* 4. Buttons & Badges */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-[#063D32]">4. Tugmalar va Belgilar</h2>
          <Card className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Bepul sinab ko&apos;rish</Button>
              <Button variant="secondary">Demo olish</Button>
              <Button variant="outline">Batafsil</Button>
              <Button variant="ghost">Bekor qilish</Button>
              <Button variant="subtle">Filtr</Button>
              <Button variant="primary" loading>
                Yuklanmoqda
              </Button>
              <Button variant="primary" disabled>
                O&apos;chirilgan
              </Button>
              <Tooltip content="Yangi buyurtma qo'shish">
                <Button variant="secondary" size="icon" aria-label="Qo'shish">
                  <Plus className="h-4 w-4" />
                </Button>
              </Tooltip>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 border-t border-[#F1FAF7] pt-5">
              <Badge variant="default">Standart</Badge>
              <Badge variant="primary">Yangi</Badge>
              <Badge variant="secondary">Pro</Badge>
              <StatusBadge status="info" />
              <StatusBadge status="pending" />
              <StatusBadge status="active" />
              <StatusBadge status="completed" />
              <StatusBadge status="cancelled" />
            </div>
          </Card>
        </section>

        {/* 5. Form Inputs */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-[#063D32]">5. Forma Elementlari</h2>
          <Card className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Input label="Kompaniya nomi" placeholder="Masalan: Toza Gilam Servis" />
            <PhoneInput label="Telefon raqam" hint="O'zbekiston raqami (+998)" />
            <Select
              label="Asosiy xizmat turi"
              options={[
                { value: "carpet", label: "Gilam yuvish" },
                { value: "curtain", label: "Parda yuvish" },
                { value: "sofa", label: "Yumshoq mebel tozalash" },
              ]}
            />
            <Input
              label="Xato holati"
              defaultValue="Noto'g'ri qiymat"
              error="Iltimos, to'g'ri ma'lumot kiriting"
            />
            <div className="flex flex-col justify-center gap-3">
              <Checkbox label="SMS xabarnomalarni yoqish" defaultChecked />
              <Switch
                checked={switchOn}
                onCheckedChange={setSwitchOn}
                label="Avtomatik kuryer biriktirish"
              />
            </div>
          </Card>
        </section>

        {/* 6. Cards: Service, Stats, Trust, Feature */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-[#063D32]">6. Kartalar Tizimi</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              label="Oylik buyurtmalar"
              value="1,284"
              delta="+18.4% o'tgan oyga nisbatan"
              icon={<BarChart3 className="h-5 w-5" />}
            />
            <StatsCard
              label="O'rtacha bajarish"
              value="24 soat"
              delta="Tezkor yetkazish"
              icon={<Clock className="h-5 w-5" />}
            />
            <StatsCard
              label="Faol kuryerlar"
              value="14 ta"
              delta="Toshkent bo'ylab"
              icon={<Truck className="h-5 w-5" />}
            />
            <StatsCard
              label="Mijozlar bahosi"
              value="4.9 / 5"
              delta="98% ijobiy fikr"
              icon={<CheckCircle2 className="h-5 w-5" />}
            />
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <ServiceCard
              icon={<Layers className="h-6 w-6" />}
              title="Gilam yuvish"
              description="Avtomatik o'lchov, kv.m narxlash va QR-kod orqali har bir gilamni kuzatish."
              priceHint="18 000 so'm / m²"
            />
            <ServiceCard
              icon={<Sparkles className="h-6 w-6" />}
              title="Parda va tyul yuvish"
              description="Yechib olish, nozik yuvish, dazmollash va joyiga ilib berish jarayonlari."
              priceHint="25 000 so'm / kg"
            />
            <FeatureCard
              badge="SaaS"
              icon={<ShieldCheck className="h-5 w-5" />}
              title="Multi-tenant xavfsizlik"
              description="Har bir kompaniya ma'lumotlari alohida izolyatsiya qilingan holda saqlanadi."
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <TrustCard
              icon={<ShieldCheck className="h-5 w-5" />}
              title="100% shaffof hisob-kitob"
              description="Har bir buyurtma va to'lov tarixi avtomatik tarzda saqlanadi."
            />
            <TrustCard
              icon={<Truck className="h-5 w-5" />}
              title="Kuryer marshrut nazorati"
              description="Olib ketish va yetkazib berish vaqtlarini aniq rejalashtiring."
            />
          </div>
        </section>

        {/* 7. Tabs, Table, States, Toast */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-[#063D32]">7. Jadval, Tablar va Holatlar</h2>
          <Tabs
            items={[
              {
                value: "orders",
                label: "Buyurtmalar jadvali",
                content: (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Mijoz</TableHead>
                        <TableHead>Xizmat</TableHead>
                        <TableHead>Summa</TableHead>
                        <TableHead>Holat</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-mono font-semibold">#CL-1042</TableCell>
                        <TableCell>Dilshod Karimov</TableCell>
                        <TableCell>Gilam yuvish (18 m²)</TableCell>
                        <TableCell className="font-semibold">324 000 so&apos;m</TableCell>
                        <TableCell>
                          <StatusBadge status="active" />
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono font-semibold">#CL-1041</TableCell>
                        <TableCell>Madina Azizova</TableCell>
                        <TableCell>Parda yuvish (6 kg)</TableCell>
                        <TableCell className="font-semibold">150 000 so&apos;m</TableCell>
                        <TableCell>
                          <StatusBadge status="completed" />
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                ),
              },
              {
                value: "states",
                label: "Yuklanish va Bo'sh holat",
                content: (
                  <div className="grid gap-4 md:grid-cols-2">
                    <EmptyState
                      icon={<Search className="h-6 w-6" />}
                      title="Buyurtmalar topilmadi"
                      description="Tanlangan filtr bo'yicha hech qanday buyurtma mavjud emas."
                      action={<Button size="sm">Filtrni tozalash</Button>}
                    />
                    <div className="space-y-4">
                      <LoadingState />
                      <div className="grid grid-cols-3 gap-3">
                        <Skeleton className="h-10" />
                        <Skeleton className="h-10" />
                        <Skeleton className="h-10" />
                      </div>
                    </div>
                  </div>
                ),
              },
            ]}
          />

          {showToast && (
            <Toast
              variant="success"
              title="Yangi buyurtma saqlandi"
              description="Kuryerga avtomatik xabarnoma yuborildi."
              onClose={() => setShowToast(false)}
            />
          )}
        </section>

        {/* 8. FAQ Accordion & Motion */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-[#063D32]">8. FAQ Akkordeon va Motion</h2>
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-3"
          >
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={item.q}
                  variants={staggerItemVariants}
                  className="overflow-hidden rounded-2xl border border-[#DDEEE8] bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left font-bold text-[#102820] hover:bg-[#F8FFFD] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#5B6B65] transition-transform ${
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
                        <p className="border-t border-[#F1FAF7] px-5 py-4 text-sm text-[#5B6B65]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </section>
      </main>

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Demo so'rov yuborish"
        description="CLEANIX jamoasi siz bilan 15 daqiqa ichida bog'lanadi."
      >
        <div className="space-y-4">
          <Input label="Ismingiz" placeholder="Azizbek" />
          <PhoneInput label="Telefon raqamingiz" />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setDialogOpen(false)}>
              Bekor qilish
            </Button>
            <Button onClick={() => setDialogOpen(false)}>Yuborish</Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
