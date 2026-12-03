"use client";

import * as React from "react";
import { Header } from "@/components/layout/header";
import { HeroSection } from "@/components/landing/hero-section";
import { QuickBenefits } from "@/components/landing/quick-benefits";
import { IndustriesSection } from "@/components/landing/industries-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { BenefitsSection } from "@/components/landing/benefits-section";
import {
  PricingSection,
  FaqSection,
  ContactCtaAndFooter,
} from "@/components/landing/pricing-faq-contact";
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
        <IndustriesSection />
        <FeaturesSection />
        <HowItWorksSection />
        <BenefitsSection />
        <PricingSection onOpenDemo={() => setDemoOpen(true)} />
        <FaqSection />
        <ContactCtaAndFooter onOpenDemo={() => setDemoOpen(true)} />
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
