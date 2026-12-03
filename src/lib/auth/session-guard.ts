import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface AuthenticatedContext {
  userId: string;
  email: string;
  fullName: string;
  memberships: Array<{
    companyId: string;
    companyName: string;
    role: string;
  }>;
}

/**
 * Server-side guard for protected routes (/dashboard, /onboarding, /select-company).
 * Redirects unauthenticated visitors to /login.
 */
export async function requireAuthenticatedUser(): Promise<AuthenticatedContext | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();

  const { data: memberships } = await supabase
    .from("company_memberships")
    .select("company_id, role, companies(name)")
    .eq("user_id", user.id)
    .eq("status", "active");

  const mapped = (memberships ?? []).map((m: Record<string, unknown>) => {
    const comp = m.companies as { name?: string } | null;
    return {
      companyId: String(m.company_id),
      companyName: comp?.name ?? "Kompaniya",
      role: String(m.role),
    };
  });

  return {
    userId: user.id,
    email: user.email ?? "",
    fullName: profile?.full_name ?? user.email ?? "Foydalanuvchi",
    memberships: mapped,
  };
}
