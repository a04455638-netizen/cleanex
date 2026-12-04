"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const onboardingSchema = z.object({
  companyName: z.string().trim().min(2, "Kompaniya nomini kiriting."),
  phone: z.string().trim().min(9, "Telefon raqamini kiriting."),
  email: z.string().email().optional().or(z.literal("")),
  city: z.string().trim().min(2),
  address: z.string().optional(),
  language: z.enum(["uz", "ru"]).default("uz"),
  orderPrefix: z.string().trim().min(1).max(5).default("CL"),
});

export async function createCompanyOnboardingAction(input: {
  companyName: string;
  phone: string;
  email?: string;
  city: string;
  address?: string;
  language: "uz" | "ru";
  orderPrefix: string;
}): Promise<{ ok: boolean; companyId?: string; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: "Supabase muhit o'zgaruvchilari sozlanmagan." };
  }

  const parsed = onboardingSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Ma'lumotlar noto'g'ri.",
    };
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: "Avval tizimga kiring." };
  }

  const digits = parsed.data.phone.replace(/\D/g, "").slice(-9);
  const normalizedPhone = digits.length === 9 ? `+998${digits}` : parsed.data.phone;
  const slugBase = parsed.data.companyName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const slug = `${slugBase || "company"}-${Date.now().toString(36)}`;

  // Ensure profile exists
  await supabase.from("profiles").upsert(
    {
      id: user.id,
      full_name: (user.user_metadata?.full_name as string) || user.email || "Foydalanuvchi",
      phone: normalizedPhone,
      preferred_language: parsed.data.language,
    },
    { onConflict: "id" }
  );

  const { data: company, error: compErr } = await supabase
    .from("companies")
    .insert({
      name: parsed.data.companyName,
      slug,
      phone: normalizedPhone,
      email: parsed.data.email || null,
      address: parsed.data.address
        ? `${parsed.data.city}, ${parsed.data.address}`
        : parsed.data.city,
      timezone: "Asia/Tashkent",
      currency: "UZS",
      status: "active",
    })
    .select("id")
    .single();

  if (compErr || !company) {
    return {
      ok: false,
      error: "Kompaniyani yaratishda xatolik yuz berdi. Migratsiyalar qo'llanilganini tekshiring.",
    };
  }

  const companyId = String(company.id);

  const { error: memErr } = await supabase.from("company_memberships").insert({
    company_id: companyId,
    user_id: user.id,
    role: "company_owner",
    status: "active",
  });

  if (memErr) {
    return { ok: false, error: "Kompaniya egasi a'zoligini yaratishda xatolik." };
  }

  await Promise.all([
    supabase.from("company_settings").insert({
      company_id: companyId,
      order_prefix: parsed.data.orderPrefix,
      default_currency: "UZS",
      timezone: "Asia/Tashkent",
    }),
    supabase.from("branches").insert({
      company_id: companyId,
      name: "Asosiy filial",
      address: parsed.data.city,
      phone: normalizedPhone,
      is_active: true,
    }),
  ]);

  revalidatePath("/dashboard");
  revalidatePath("/onboarding");
  revalidatePath("/select-company");

  return { ok: true, companyId };
}
