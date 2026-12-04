"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";
import { isValidStatusTransition } from "../utils/workflow";
import type { OrderStatus } from "../types";

const statusUpdateSchema = z.object({
  orderId: z.string().uuid(),
  nextStatus: z.string(),
  reason: z.string().optional(),
});

export async function updateOrderStatusAction(input: {
  orderId: string;
  nextStatus: OrderStatus;
  reason?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const ctx = await requireAuthenticatedUser();
  const companyId = ctx?.memberships[0]?.companyId;
  if (!ctx || !companyId || !isSupabaseConfigured()) {
    return { ok: false, error: "Supabase ulanishi yoki kompaniya ruxsati mavjud emas." };
  }

  const parsed = statusUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Noto'g'ri so'rov ma'lumotlari." };
  }

  if (parsed.data.nextStatus === "cancelled" && !parsed.data.reason?.trim()) {
    return { ok: false, error: "Bekor qilish sababini kiritish majburiy." };
  }

  const supabase = await createSupabaseServerClient();
  const { data: existing, error: fetchError } = await supabase
    .from("orders")
    .select("id, status")
    .eq("company_id", companyId)
    .eq("id", parsed.data.orderId)
    .maybeSingle();

  if (fetchError || !existing) {
    return { ok: false, error: "Buyurtma topilmadi." };
  }

  const currentStatus = existing.status as OrderStatus;
  if (!isValidStatusTransition(currentStatus, parsed.data.nextStatus as OrderStatus)) {
    return { ok: false, error: "Ushbu holatga o'tishga ruxsat etilmagan." };
  }

  const { error: updateError } = await supabase
    .from("orders")
    .update({ status: parsed.data.nextStatus })
    .eq("company_id", companyId)
    .eq("id", parsed.data.orderId);

  if (updateError) {
    return { ok: false, error: "Holatni yangilashda xatolik yuz berdi." };
  }

  revalidatePath("/dashboard/orders");
  revalidatePath(`/dashboard/orders/${parsed.data.orderId}`);
  revalidatePath("/dashboard");

  return { ok: true };
}
