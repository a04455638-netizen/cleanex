import type { NextRequest } from "next/server";
import { updateSupabaseSession } from "@/lib/supabase/session";

/**
 * Next.js 16 proxy entry point for Supabase SSR session refresh.
 */
export async function proxy(request: NextRequest) {
  return updateSupabaseSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
