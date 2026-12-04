"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Layers,
  Sparkles,
  Sofa,
  BedDouble,
  Droplets,
  Building2,
  Briefcase,
  Check,
} from "lucide-react";
import { CleanixLogo } from "@/components/brand/cleanix-logo";
import { Button } from "@/components/ui/button";
import { Input, PhoneInput } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { createCompanyOnboardingAction } from "@/features/onboarding/actions/onboarding-actions";

const businessTypes = [
  { id: "carpet", label: "Gilam yuvish", icon: Layers },
  { id: "curtain", label: "Parda yuvish", icon: Sparkles },
  { id: "upholstery", label: "Yumshoq mebel tozalash", icon: Sofa },
  { id: "mattress", label: "Matras tozalash", icon: BedDouble },
  { id: "dry_clean", label: "Kimyoviy tozalash", icon: Droplets },
  { id: "cleaning", label: "Cleaning xizmatlari", icon: Building2 },
  { id: "other", label: "Boshqa xizmatlar", icon: Briefcase },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [companyName, setCompanyName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [city, setCity] = React.useState("Toshkent");
  const [address, setAddress] = React.useState("");
  const [selectedTypes, setSelectedTypes] = React.useState<string[]>(["carpet"]);
  const [language, setLanguage] = React.useState("uz");
  const [orderPrefix, setOrderPrefix] = React.useState("CL");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  function toggleType(id: string) {
    setSelectedTypes((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  async function handleFinish(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await createCompanyOnboardingAction({
      companyName,
      phone,
      email,
      city,
      address,
      language: language === "ru" ? "ru" : "uz",
      orderPrefix,
    });
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? "Kompaniya yaratishda xatolik yuz berdi.");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F8FFFD] px-4 py-10 text-[#102820]">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center justify-between">
          <CleanixLogo size="md" />
          <span className="rounded-full border border-[#DDEEE8] bg-white px-3 py-1 text-xs font-bold text-[#063D32]">
            Qadam {step} / 3
          </span>
        </div>

        {/* Step Progress */}
        <div className="mt-6 grid grid-cols-3 gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-colors ${
                s <= step ? "bg-[#38E0C4]" : "bg-[#DDEEE8]"
              }`}
            />
          ))}
        </div>

        <Card className="mt-6 p-6 sm:p-8">
          <form onSubmit={handleFinish} className="space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <h1 className="text-2xl font-extrabold text-[#063D32]">
                  Biznes ma&apos;lumotlari
                </h1>
                <Input
                  label="Kompaniya nomi"
                  placeholder="Masalan: Toza Gilam Servis"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                />
                <PhoneInput
                  label="Biznes telefon raqami"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Biznes email (ixtiyoriy)"
                    type="email"
                    placeholder="info@kompaniya.uz"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Input
                    label="Shahar (O'zbekiston)"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </div>
                <Input
                  label="Manzil (ixtiyoriy)"
                  placeholder="Chilonzor tumani..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h1 className="text-2xl font-extrabold text-[#063D32]">
                  Xizmat yo&apos;nalishlari
                </h1>
                <p className="text-sm text-[#5B6B65]">
                  Kompaniyangiz ko&apos;rsatadigan asosiy xizmatlarni tanlang.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {businessTypes.map((bt) => {
                    const Icon = bt.icon;
                    const active = selectedTypes.includes(bt.id);
                    return (
                      <button
                        key={bt.id}
                        type="button"
                        onClick={() => toggleType(bt.id)}
                        className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                          active
                            ? "border-[#24CFC8] bg-[#E9FBF6]"
                            : "border-[#DDEEE8] bg-white hover:border-[#C2DFD5]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="h-5 w-5 text-[#063D32]" />
                          <span className="text-sm font-bold text-[#102820]">
                            {bt.label}
                          </span>
                        </div>
                        {active && <Check className="h-4 w-4 text-[#063D32]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h1 className="text-2xl font-extrabold text-[#063D32]">
                  Kompaniya sozlamalari
                </h1>
                <Select
                  label="Asosiy til"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  options={[
                    { value: "uz", label: "O'zbek (Lotin)" },
                    { value: "ru", label: "Русский" },
                  ]}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Valyuta" value="UZS" disabled />
                  <Input label="Vaqt mintaqasi" value="Asia/Tashkent" disabled />
                </div>
                <Input
                  label="Buyurtma raqami prefiksi"
                  value={orderPrefix}
                  onChange={(e) => setOrderPrefix(e.target.value.toUpperCase())}
                  maxLength={5}
                />
                <div className="rounded-2xl border border-dashed border-[#C2DFD5] bg-[#F8FFFD] p-4 text-xs text-[#5B6B65]">
                  Kompaniya logotipini yuklash (Supabase Storage) keyingi bosqichda faollashtiriladi.
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]"
              >
                {error}
              </div>
            )}

            <div className="flex items-center justify-between border-t border-[#F1FAF7] pt-4">
              {step > 1 ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                >
                  Orqaga
                </Button>
              ) : (
                <span />
              )}

              {step < 3 ? (
                <Button
                  type="button"
                  onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3)}
                >
                  Keyingi qadam
                </Button>
              ) : (
                <Button type="submit" loading={loading}>
                  Kompaniyani yaratish
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
