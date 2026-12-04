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

const createOrderSchema = z.object({
  customerId: z.string().optional(),
  newCustomerName: z.string().optional(),
  newCustomerPhone: z.string().optional(),
  items: z
    .array(
      z.object({
        serviceId: z.string().uuid(),
        itemName: z.string().min(1),
        quantity: z.number().positive(),
        unitPrice: z.number().nonnegative(),
      })
    )
    .min(1, "Kamida bitta xizmat tanlang."),
  pickupAddress: z.string().optional(),
  deliveryAddress: z.string().optional(),
  deliveryFee: z.number().nonnegative().default(0),
  notes: z.string().optional(),
});

export async function createOrderAction(input: {
  customerId?: string;
  newCustomerName?: string;
  newCustomerPhone?: string;
  items: Array<{
    serviceId: string;
    itemName: string;
    quantity: number;
    unitPrice: number;
  }>;
  pickupAddress?: string;
  deliveryAddress?: string;
  deliveryFee?: number;
  notes?: string;
}): Promise<{ ok: boolean; orderId?: string; error?: string }> {
  const ctx = await requireAuthenticatedUser();
  const companyId = ctx?.memberships[0]?.companyId;
  if (!ctx || !companyId || !isSupabaseConfigured()) {
    return {
      ok: false,
      error: "Buyurtma yaratish uchun tizimga kiring va kompaniya a'zoligini tasdiqlang.",
    };
  }

  const parsed = createOrderSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Buyurtma ma'lumotlari noto'g'ri.",
    };
  }

  const supabase = await createSupabaseServerClient();
  let customerId = parsed.data.customerId;

  if (!customerId && parsed.data.newCustomerName && parsed.data.newCustomerPhone) {
    const digits = parsed.data.newCustomerPhone.replace(/\D/g, "").slice(-9);
    const { data: newCust, error: custErr } = await supabase
      .from("customers")
      .insert({
        company_id: companyId,
        full_name: parsed.data.newCustomerName.trim(),
        phone: `+998${digits}`,
      })
      .select("id")
      .single();

    if (custErr || !newCust) {
      return { ok: false, error: "Yangi mijozni saqlashda xatolik yuz berdi." };
    }
    customerId = String(newCust.id);
  }

  if (!customerId) {
    return { ok: false, error: "Mijozni tanlang yoki yangi mijoz kiriting." };
  }

  const subtotal = parsed.data.items.reduce(
    (sum, it) => sum + Math.round(it.quantity * it.unitPrice),
    0
  );
  const deliveryFee = Math.round(parsed.data.deliveryFee ?? 0);
  const totalAmount = subtotal + deliveryFee;
  const orderNumber = `CL-${Date.now().toString().slice(-6)}`;

  const { data: order, error: orderErr } = await supabase
    .from("orders")
    .insert({
      company_id: companyId,
      customer_id: customerId,
      order_number: orderNumber,
      status: "new",
      payment_status: "unpaid",
      subtotal,
      delivery_fee: deliveryFee,
      total_amount: totalAmount,
      pickup_address: parsed.data.pickupAddress || null,
      delivery_address: parsed.data.deliveryAddress || null,
      notes: parsed.data.notes || null,
      created_by: ctx.userId,
    })
    .select("id")
    .single();

  if (orderErr || !order) {
    return {
      ok: false,
      error: "Buyurtmani saqlashda xatolik yuz berdi. Migratsiyalar qo'llanilganini tekshiring.",
    };
  }

  const orderId = String(order.id);
  await supabase.from("order_items").insert(
    parsed.data.items.map((it) => ({
      company_id: companyId,
      order_id: orderId,
      service_id: it.serviceId,
      item_name: it.itemName,
      quantity: it.quantity,
      unit: "item",
      unit_price: Math.round(it.unitPrice),
      total_price: Math.round(it.quantity * it.unitPrice),
    }))
  );

  revalidatePath("/dashboard/orders");
  revalidatePath("/dashboard");

  return { ok: true, orderId };
}
