"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authDictionary, type AuthLocale } from "@/i18n/auth";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function PortalLoginPage() {
  const router = useRouter();
  const [locale, setLocale] = React.useState<AuthLocale>("uz");
  const t = authDictionary[locale];

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!isSupabaseConfigured()) {
      setError(t.configMissing);
      return;
    }

    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (authError) {
        setError(
          locale === "uz" ? "Email yoki parol noto'g'ri." : "Неверный email или пароль."
        );
        return;
      }
      router.push("/portal");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell locale={locale} onLocaleChange={setLocale}>
      <h1 className="text-3xl font-extrabold text-[#063D32]">{t.welcomeTitle}</h1>
      <p className="mt-2 text-sm text-[#5B6B65]">
        {locale === "uz"
          ? "Buyurtmalaringizni kuzatish uchun mijoz kabinetiga kiring"
          : "Войдите в кабинет клиента для отслеживания заказов"}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
        {error && (
          <p className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full" size="lg" loading={loading}>
          {t.loginButton}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[#5B6B65]">
        {t.noAccount}{" "}
        <Link href="/portal/register" className="font-bold text-[#063D32] hover:text-[#24CFC8]">
          {t.registerButton}
        </Link>
      </p>
    </AuthShell>
  );
}
