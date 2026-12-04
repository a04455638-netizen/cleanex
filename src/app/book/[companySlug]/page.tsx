import * as React from "react";
import Link from "next/link";
import { Layers, ArrowRight } from "lucide-react";
import { CleanixLogo } from "@/components/brand/cleanix-logo";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

async function PublicBookingContent({
  params,
}: {
  params: Promise<{ companySlug: string }>;
}) {
  const { companySlug } = await params;

  let company: { id: string; name: string; public_description?: string | null; phone?: string | null } | null = null;
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("companies")
      .select("id, name, public_description, phone")
      .eq("slug", companySlug)
      .eq("public_booking_enabled", true)
      .eq("status", "active")
      .maybeSingle();
    company = data;
  }

  return (
    <div className="min-h-screen bg-[#F8FFFD] text-[#102820]">
      <header className="border-b border-[#DDEEE8] bg-white">
        <div className="mx-auto flex max-w-[1000px] items-center justify-between px-4 py-3.5 sm:px-6">
          <Link href="/">
            <CleanixLogo size="sm" />
          </Link>
          <Link
            href="/portal/login"
            className="rounded-full border border-[#DDEEE8] px-4 py-1.5 text-xs font-bold text-[#063D32] hover:border-[#24CFC8]"
          >
            Mijoz kabineti
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1000px] px-4 py-10 sm:px-6">
        {!company ? (
          <EmptyState
            icon={<Layers className="h-6 w-6" />}
            title="Onlayn buyurtma sahifasi faol emas"
            description={`"${companySlug}" kompaniyasi hozircha onlayn buyurtmalarni qabul qilmaydi yoki sahifa topilmadi.`}
          />
        ) : (
          <Card className="p-8 space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold text-[#063D32]">{company.name}</h1>
              {company.public_description && (
                <p className="mt-2 text-sm text-[#5B6B65]">{company.public_description}</p>
              )}
            </div>
            <Link
              href={`/portal/book/${companySlug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#38E0C4] px-6 py-3 text-sm font-bold text-[#063D32]"
            >
              Onlayn buyurtma berish
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Card>
        )}
      </main>
    </div>
  );
}

export default function PublicCompanyBookingPage({
  params,
}: {
  params: Promise<{ companySlug: string }>;
}) {
  return (
    <React.Suspense fallback={null}>
      <PublicBookingContent params={params} />
    </React.Suspense>
  );
}
