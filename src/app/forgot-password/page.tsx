"use client";

import * as React from "react";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authDictionary, type AuthLocale } from "@/i18n/auth";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function ForgotPasswordPage() {
  const [locale, setLocale] = React.useState<AuthLocale>("uz");
  const t = authDictionary[locale];

  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [sent, setSent] = React.useState(false);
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
      await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      });
      setSent(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell locale={locale} onLocaleChange={setLocale}>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#063D32]">
        {t.forgotTitle}
      </h1>
      <p className="mt-2 text-sm text-[#5B6B65]">{t.forgotDesc}</p>

      {sent ? (
        <div className="mt-6 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-4 text-sm font-medium text-[#065F46]">
          {t.forgotSent}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Input
            label={t.emailLabel}
            type="email"
            placeholder={t.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
      )}

      <div className="mt-6 text-center">
        <Link
          href="/login"
          className="text-sm font-bold text-[#063D32] hover:text-[#24CFC8]"
        >
          {t.backToLogin}
        </Link>
      </div>
    </AuthShell>
  );
}
