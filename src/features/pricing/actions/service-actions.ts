"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

const createServiceSchema = z.object({
  name: z.string().trim().min(2, "Xizmat nomini kiriting."),
  unit: z.enum(["sqm", "linear_m", "kg", "item", "fixed", "hour"]),
  unitPrice: z.number().int().nonnegative("Narx manfiy bo'lmasligi kerak."),
  minOrderAmount: z.number().int().nonnegative().default(0),
});

export async function createServiceAction(input: {
  name: string;
  unit: "sqm" | "linear_m" | "kg" | "item" | "fixed" | "hour";
  unitPrice: number;
  minOrderAmount?: number;
}): Promise<{ ok: boolean; serviceId?: string; error?: string }> {
  const ctx = await requireAuthenticatedUser();
  const companyId = ctx?.memberships[0]?.companyId;
  if (!ctx || !companyId || !isSupabaseConfigured()) {
    return { ok: false, error: "Kompaniya a'zoligi tasdiqlanmadi." };
  }

  const parsed = createServiceSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Xizmat ma'lumotlari noto'g'ri.",
    };
  }

  const supabase = await createSupabaseServerClient();

  // Find or create a default category for the company
  let { data: category } = await supabase
    .from("service_categories")
    .select("id")
    .eq("company_id", companyId)
    .limit(1)
    .maybeSingle();

  if (!category) {
    const { data: createdCat, error: catErr } = await supabase
      .from("service_categories")
      .insert({
        company_id: companyId,
        name: "Asosiy xizmatlar",
        slug: "asosiy-xizmatlar",
        is_active: true,
      })
      .select("id")
      .single();

    if (catErr || !createdCat) {
      return { ok: false, error: "Xizmat kategoriyasini yaratishda xatolik." };
    }
    category = createdCat;
  }

  const { data: service, error: srvErr } = await supabase
    .from("services")
    .insert({
      company_id: companyId,
      category_id: category.id,
      name: parsed.data.name,
      is_active: true,
    })
    .select("id")
    .single();

  if (srvErr || !service) {
    return { ok: false, error: "Xizmatni saqlashda xatolik yuz berdi." };
  }

  const { error: priceErr } = await supabase.from("service_prices").insert({
    company_id: companyId,
    service_id: service.id,
    unit: parsed.data.unit,
    unit_price: parsed.data.unitPrice,
    min_order_amount: parsed.data.minOrderAmount,
    is_active: true,
  });

  if (priceErr) {
    return { ok: false, error: "Xizmat narxini saqlashda xatolik yuz berdi." };
  }

  revalidatePath("/dashboard/services");
  revalidatePath("/dashboard/orders/new");

  return { ok: true, serviceId: String(service.id) };
}
