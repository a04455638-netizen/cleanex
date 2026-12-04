"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input, PhoneInput } from "@/components/ui/input";
import { authDictionary, type AuthLocale } from "@/i18n/auth";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function PortalRegisterPage() {
  const router = useRouter();
  const [locale, setLocale] = React.useState<AuthLocale>("uz");
  const t = authDictionary[locale];

  const [fullName, setFullName] = React.useState("");
  const [phoneDigits, setPhoneDigits] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const digits = phoneDigits.replace(/\D/g, "");
    if (digits.length !== 9) {
      setError(
        locale === "uz"
          ? "Telefon raqam +998 XX XXX XX XX formatida bo'lishi kerak."
          : "Номер телефона должен быть в формате +998 XX XXX XX XX."
      );
      return;
    }
    if (password.length < 12) {
      setError(t.passwordStrengthWeak);
      return;
    }
    if (password !== confirmPassword) {
      setError(locale === "uz" ? "Parollar mos kelmadi." : "Пароли не совпадают.");
      return;
    }
    if (!isSupabaseConfigured()) {
      setError(t.configMissing);
      return;
    }

    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/portal`,
          data: { full_name: fullName.trim(), contact_phone: `+998${digits}` },
        },
      });
      if (signUpError) {
        setError(
          locale === "uz"
            ? "Ro'yxatdan o'tishda xatolik yuz berdi."
            : "Ошибка при регистрации."
        );
        return;
      }
      router.push("/verify-email");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell locale={locale} onLocaleChange={setLocale}>
      <h1 className="text-3xl font-extrabold text-[#063D32]">{t.createAccountTitle}</h1>
      <p className="mt-2 text-sm text-[#5B6B65]">
        {locale === "uz"
          ? "Mijoz sifatida ro'yxatdan o'ting va buyurtmalarni kuzating"
          : "Зарегистрируйтесь как клиент и отслеживайте заказы"}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Input
          label={t.fullNameLabel}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
        <PhoneInput
          label={t.phoneLabel}
          hint={t.phoneHint}
          value={phoneDigits}
          onChange={(e) => setPhoneDigits(e.target.value)}
          required
        />
        <Input
          label={t.emailLabel}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label={t.passwordLabel}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Input
          label={t.confirmPasswordLabel}
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        {error && (
          <p className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full" size="lg" loading={loading}>
          {t.registerButton}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[#5B6B65]">
        {t.hasAccount}{" "}
        <Link href="/portal/login" className="font-bold text-[#063D32] hover:text-[#24CFC8]">
          {t.loginButton}
        </Link>
      </p>
    </AuthShell>
  );
}
