"use client";

import * as React from "react";
import { Header } from "@/components/layout/header";
import { HeroSection } from "@/components/landing/hero-section";
import { QuickBenefits } from "@/components/landing/quick-benefits";
import { Dialog } from "@/components/ui/dialog";
import { Input, PhoneInput } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const [demoOpen, setDemoOpen] = React.useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102820]">
      <Header onOpenDemo={() => setDemoOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenDemo={() => setDemoOpen(true)} />
        <QuickBenefits />

        {/* Semantic anchor containers prepared for upcoming phases */}
        <section id="features" aria-label="Imkoniyatlar" />
        <section id="industries" aria-label="Kimlar uchun" />
        <section id="how-it-works" aria-label="Qanday ishlaydi" />
        <section id="benefits" aria-label="Afzalliklar" />
        <section id="pricing" aria-label="Tariflar" />
        <section id="faq" aria-label="Ko'p so'raladigan savollar" />
        <section id="contact" aria-label="Bog'lanish" />
      </main>

      <Dialog
        open={demoOpen}
        onOpenChange={setDemoOpen}
        title="CLEANIX Demo so'rovi"
        description="Ma'lumotlaringizni qoldiring — jamoamiz siz bilan bog'lanib tizimni ko'rsatib beradi."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDemoOpen(false);
          }}
          className="space-y-4"
        >
          <Input label="Ismingiz" placeholder="Masalan: Azizbek" required />
          <Input label="Kompaniya nomi" placeholder="Masalan: Toza Gilam Servis" />
          <PhoneInput label="Telefon raqamingiz" required />
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setDemoOpen(false)}
            >
              Bekor qilish
            </Button>
            <Button type="submit">So&apos;rov yuborish</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
