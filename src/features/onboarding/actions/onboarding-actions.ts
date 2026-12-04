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

  const { data: companyId, error } = await supabase.rpc("create_company_onboarding", {
    p_company_name: parsed.data.companyName,
    p_phone: normalizedPhone,
    p_email: parsed.data.email || null,
    p_city: parsed.data.city,
    p_address: parsed.data.address || null,
    p_language: parsed.data.language,
    p_order_prefix: parsed.data.orderPrefix,
  });

  if (error || !companyId) {
    return {
      ok: false,
      error: "Kompaniyani yaratishda xatolik yuz berdi. CLEANIX_SETUP.sql bajarilganini tekshiring.",
    };
  }

  revalidatePath("/dashboard");
  revalidatePath("/onboarding");
  revalidatePath("/select-company");

  return { ok: true, companyId: String(companyId) };
}
