"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

const createEmployeeSchema = z.object({
  fullName: z.string().trim().min(2, "Xodim ismini kiriting."),
  phone: z.string().trim().min(9, "Telefon raqamini kiriting."),
  jobPosition: z.string().trim().min(2, "Lavozimni kiriting."),
});

export async function createEmployeeAction(input: {
  fullName: string;
  phone: string;
  jobPosition: string;
}): Promise<{ ok: boolean; employeeId?: string; error?: string }> {
  const ctx = await requireAuthenticatedUser();
  const companyId = ctx?.memberships[0]?.companyId;
  if (!ctx || !companyId || !isSupabaseConfigured()) {
    return { ok: false, error: "Kompaniya a'zoligi tasdiqlanmadi." };
  }

  const parsed = createEmployeeSchema.safeParse(input);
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
    .from("employees")
    .insert({
      company_id: companyId,
      full_name: parsed.data.fullName,
      phone: `+998${digits}`,
      job_position: parsed.data.jobPosition,
      employment_status: "active",
    })
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: "Xodimni saqlashda xatolik yuz berdi." };
  }

  revalidatePath("/dashboard/employees");
  return { ok: true, employeeId: String(data.id) };
}
