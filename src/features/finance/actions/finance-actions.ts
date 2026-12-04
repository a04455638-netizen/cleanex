"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

const paymentSchema = z.object({
  orderNumber: z.string().trim().min(1, "Buyurtma raqamini kiriting."),
  amount: z.number().int().positive("Summa 0 dan katta bo'lishi kerak."),
  method: z.enum(["cash", "card", "bank_transfer", "click", "payme", "other"]),
});

export async function createPaymentAction(input: {
  orderNumber: string;
  amount: number;
  method: "cash" | "card" | "bank_transfer" | "click" | "payme" | "other";
}): Promise<{ ok: boolean; error?: string }> {
  const ctx = await requireAuthenticatedUser();
  const companyId = ctx?.memberships[0]?.companyId;
  if (!ctx || !companyId || !isSupabaseConfigured()) {
    return { ok: false, error: "Kompaniya a'zoligi tasdiqlanmadi." };
  }

  const parsed = paymentSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Noto'g'ri ma'lumot." };
  }

  const supabase = await createSupabaseServerClient();
  const { data: order } = await supabase
    .from("orders")
    .select("id, total_amount")
    .eq("company_id", companyId)
    .eq("order_number", parsed.data.orderNumber.replace(/^#/, ""))
    .maybeSingle();

  if (!order) {
    return { ok: false, error: "Bunday buyurtma raqami topilmadi." };
  }

  const { error: payErr } = await supabase.from("payments").insert({
    company_id: companyId,
    order_id: order.id,
    amount: parsed.data.amount,
    payment_method: parsed.data.method,
    payment_status: "paid",
    recorded_by: ctx.userId,
  });

  if (payErr) {
    return { ok: false, error: "To'lovni saqlashda xatolik yuz berdi." };
  }

  await supabase
    .from("orders")
    .update({
      payment_status: parsed.data.amount >= Number(order.total_amount) ? "paid" : "partial",
    })
    .eq("company_id", companyId)
    .eq("id", order.id);

  revalidatePath("/dashboard/finance");
  revalidatePath("/dashboard/finance/payments");
  revalidatePath("/dashboard");

  return { ok: true };
}

const expenseSchema = z.object({
  title: z.string().trim().min(2, "Xarajat nomini kiriting."),
  amount: z.number().int().positive("Summa 0 dan katta bo'lishi kerak."),
});

export async function createExpenseAction(input: {
  title: string;
  amount: number;
}): Promise<{ ok: boolean; error?: string }> {
  const ctx = await requireAuthenticatedUser();
  const companyId = ctx?.memberships[0]?.companyId;
  if (!ctx || !companyId || !isSupabaseConfigured()) {
    return { ok: false, error: "Kompaniya a'zoligi tasdiqlanmadi." };
  }

  const parsed = expenseSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Noto'g'ri ma'lumot." };
  }

  const supabase = await createSupabaseServerClient();
  let { data: cat } = await supabase
    .from("expense_categories")
    .select("id")
    .eq("company_id", companyId)
    .limit(1)
    .maybeSingle();

  if (!cat) {
    const { data: createdCat, error: catErr } = await supabase
      .from("expense_categories")
      .insert({ company_id: companyId, name: "Umumiy xarajatlar" })
      .select("id")
      .single();
    if (catErr || !createdCat) {
      return { ok: false, error: "Xarajat kategoriyasini yaratishda xatolik." };
    }
    cat = createdCat;
  }

  const { error: expErr } = await supabase.from("expenses").insert({
    company_id: companyId,
    category_id: cat.id,
    amount: parsed.data.amount,
    description: parsed.data.title,
    recorded_by: ctx.userId,
  });

  if (expErr) {
    return { ok: false, error: "Xarajatni saqlashda xatolik yuz berdi." };
  }

  revalidatePath("/dashboard/expenses");
  revalidatePath("/dashboard/finance");
  revalidatePath("/dashboard");

  return { ok: true };
}
