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

function getPasswordStrength(pw: string) {
  if (pw.length < 12) return { level: 1, color: "bg-[#EF4444]" };
  if (pw.length < 16) return { level: 2, color: "bg-[#F59E0B]" };
  return { level: 3, color: "bg-[#10B981]" };
}

export default function RegisterPage() {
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

  const strength = getPasswordStrength(password);
  const strengthLabel =
    strength.level === 1
      ? t.passwordStrengthWeak
      : strength.level === 2
      ? t.passwordStrengthMedium
      : t.passwordStrengthStrong;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const normalizedDigits = phoneDigits.replace(/\D/g, "");
    if (normalizedDigits.length !== 9) {
      setError(
        locale === "uz"
          ? "Telefon raqam 9 ta raqamdan iborat bo'lishi kerak (+998 XX XXX XX XX)."
          : "Номер телефона должен содержать 9 цифр (+998 XX XXX XX XX)."
      );
      return;
    }

    if (password.length < 12) {
      setError(t.passwordStrengthWeak);
      return;
    }

    if (password !== confirmPassword) {
      setError(
        locale === "uz"
          ? "Parollar bir-biriga mos kelmadi."
          : "Пароли не совпадают."
      );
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
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            full_name: fullName.trim(),
            contact_phone: `+998${normalizedDigits}`,
          },
        },
      });

      if (signUpError) {
        setError(
          locale === "uz"
            ? "Ro'yxatdan o'tishda xatolik yuz berdi. Ma'lumotlarni tekshiring."
            : "Ошибка при регистрации. Проверьте введенные данные."
        );
        return;
      }

      router.push("/verify-email");
    } catch {
      setError(
        locale === "uz"
          ? "Tarmoq xatoligi yuz berdi."
          : "Произошла ошибка сети."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell locale={locale} onLocaleChange={setLocale}>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#063D32]">
        {t.createAccountTitle}
      </h1>
      <p className="mt-2 text-sm text-[#5B6B65]">{t.createAccountSubtitle}</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Input
          label={t.fullNameLabel}
          autoComplete="name"
          placeholder={t.fullNamePlaceholder}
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
          autoComplete="email"
          placeholder={t.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="space-y-1.5">
          <Input
            label={t.passwordLabel}
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {password.length > 0 && (
            <div className="space-y-1">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DDEEE8]">
                <div
                  className={`h-full transition-all ${strength.color}`}
                  style={{ width: `${(strength.level / 3) * 100}%` }}
                />
              </div>
              <p className="text-xs text-[#5B6B65]">{strengthLabel}</p>
            </div>
          )}
        </div>

        <Input
          label={t.confirmPasswordLabel}
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]"
          >
            {error}
          </div>
        )}

        <Button type="submit" className="w-full" size="lg" loading={loading}>
          {t.registerButton}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[#5B6B65]">
        {t.hasAccount}{" "}
        <Link
          href="/login"
          className="font-bold text-[#063D32] hover:text-[#24CFC8]"
        >
          {t.loginButton}
        </Link>
      </p>
    </AuthShell>
  );
}
