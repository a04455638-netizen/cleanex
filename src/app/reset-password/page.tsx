"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authDictionary, type AuthLocale } from "@/i18n/auth";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [locale, setLocale] = React.useState<AuthLocale>("uz");
  const t = authDictionary[locale];

  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password.length < 12) {
      setError(t.passwordStrengthWeak);
      return;
    }
    if (password !== confirm) {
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
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) {
        setError(
          locale === "uz"
            ? "Havola eskirgan yoki yaroqsiz. Qayta urinib ko'ring."
            : "Ссылка устарела или недействительна."
        );
        return;
      }
      router.push("/login");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell locale={locale} onLocaleChange={setLocale}>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#063D32]">
        {t.resetTitle}
      </h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Input
          label={t.passwordLabel}
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Input
          label={t.confirmPasswordLabel}
          type="password"
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
        />
        {error && (
          <p className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full" size="lg" loading={loading}>
          {t.resetButton}
        </Button>
      </form>
    </AuthShell>
  );
}
