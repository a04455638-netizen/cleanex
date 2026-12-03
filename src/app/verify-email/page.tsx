"use client";

import * as React from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authDictionary, type AuthLocale } from "@/i18n/auth";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function VerifyEmailPage() {
  const [locale, setLocale] = React.useState<AuthLocale>("uz");
  const t = authDictionary[locale];

  const [email, setEmail] = React.useState("");
  const [cooldown, setCooldown] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const [message, setMessage] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function handleResend(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    if (!isSupabaseConfigured()) {
      setMessage(t.configMissing);
      return;
    }
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.resend({
        type: "signup",
        email: email.trim(),
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      setCooldown(60);
      setMessage(
        locale === "uz"
          ? "Tasdiqlash havolasi qayta yuborildi."
          : "Ссылка для подтверждения отправлена повторно."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell locale={locale} onLocaleChange={setLocale}>
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9FBF6] text-[#063D32]">
        <MailCheck className="h-7 w-7 text-[#24CFC8]" />
      </div>
      <h1 className="text-2xl font-extrabold tracking-tight text-[#063D32] sm:text-3xl">
        {t.verifyEmailTitle}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-[#5B6B65]">
        {t.verifyEmailDesc}
      </p>

      <form onSubmit={handleResend} className="mt-6 space-y-4">
        <Input
          label={t.emailLabel}
          type="email"
          placeholder={t.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        {message && (
          <p className="rounded-xl border border-[#DDEEE8] bg-[#F8FFFD] px-3.5 py-2.5 text-xs font-medium text-[#063D32]">
            {message}
          </p>
        )}
        <Button
          type="submit"
          variant="outline"
          className="w-full"
          loading={loading}
          disabled={cooldown > 0}
        >
          {cooldown > 0 ? `${t.resendButton} (${cooldown}s)` : t.resendButton}
        </Button>
      </form>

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
