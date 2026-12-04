"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { authDictionary, type AuthLocale } from "@/i18n/auth";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function LoginPage() {
  const router = useRouter();
  const [locale, setLocale] = React.useState<AuthLocale>("uz");
  const t = authDictionary[locale];

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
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
        if (authError.message.toLowerCase().includes("email not confirmed")) {
          router.push("/verify-email");
          return;
        }
        const codeLabel = authError.code ? ` (${authError.code})` : "";
        setError(
          locale === "uz"
            ? `Kirish xatoligi${codeLabel}: ${authError.message}`
            : `Ошибка входа${codeLabel}: ${authError.message}`
        );
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError(
        locale === "uz"
          ? "Tarmoq xatoligi yuz berdi. Qayta urinib ko'ring."
          : "Ошибка сети. Попробуйте еще раз."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell locale={locale} onLocaleChange={setLocale}>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#063D32]">
        {t.welcomeTitle}
      </h1>
      <p className="mt-2 text-sm text-[#5B6B65]">{t.welcomeSubtitle}</p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <Input
          label={t.emailLabel}
          type="email"
          autoComplete="email"
          placeholder={t.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="relative">
          <Input
            label={t.passwordLabel}
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-[34px] rounded-lg p-1.5 text-[#5B6B65] hover:bg-[#F8FFFD] cursor-pointer"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <div className="flex items-center justify-between pt-1">
          <Checkbox label={t.rememberMe} defaultChecked />
          <Link
            href="/forgot-password"
            className="text-xs font-semibold text-[#063D32] hover:text-[#24CFC8]"
          >
            {t.forgotPassword}
          </Link>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]"
          >
            {error}
          </div>
        )}

        <Button type="submit" className="w-full" size="lg" loading={loading}>
          {t.loginButton}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[#5B6B65]">
        {t.noAccount}{" "}
        <Link
          href="/register"
          className="font-bold text-[#063D32] hover:text-[#24CFC8]"
        >
          {t.registerButton}
        </Link>
      </p>
    </AuthShell>
  );
}
