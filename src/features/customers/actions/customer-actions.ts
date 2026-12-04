"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

const customerSchema = z.object({
  fullName: z.string().trim().min(2, "Mijoz ismini kiriting."),
  phone: z.string().trim().min(9, "Telefon raqamini kiriting."),
  address: z.string().optional(),
  notes: z.string().optional(),
});

export async function createCustomerAction(input: {
  fullName: string;
  phone: string;
  address?: string;
  notes?: string;
}): Promise<{ ok: boolean; customerId?: string; error?: string }> {
  const ctx = await requireAuthenticatedUser();
  const companyId = ctx?.memberships[0]?.companyId;
  if (!ctx || !companyId || !isSupabaseConfigured()) {
    return { ok: false, error: "Kompaniya a'zoligi tasdiqlanmadi." };
  }

  const parsed = customerSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Ma'lumotlar noto'g'ri.",
    };
  }

  const digits = parsed.data.phone.replace(/\D/g, "").slice(-9);
  if (digits.length !== 9) {
    return { ok: false, error: "Telefon raqam +998 XX XXX XX XX formatida bo'lishi kerak." };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("customers")
    .insert({
      company_id: companyId,
      full_name: parsed.data.fullName,
      phone: `+998${digits}`,
      address: parsed.data.address?.trim() || null,
      notes: parsed.data.notes?.trim() || null,
      customer_status: "active",
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: "Mijozni saqlashda xatolik yuz berdi (raqam band bo'lishi mumkin)." };
  }

  revalidatePath("/dashboard/customers");
  revalidatePath("/dashboard/orders/new");
  revalidatePath("/dashboard");

  return { ok: true, customerId: String(data.id) };
}
