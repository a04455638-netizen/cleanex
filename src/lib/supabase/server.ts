import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabasePublicConfig } from "./config";

/**
 * Creates a Supabase server client for Server Components, Server Actions,
 * and Route Handlers using Next.js `cookies()`.
 */
export async function createSupabaseServerClient(): Promise<SupabaseClient> {
  const { url, key } = getSupabasePublicConfig();
  const cookieStore = await cookies();

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Called from a Server Component where cookie mutation is not permitted.
          // Session refresh is handled in src/proxy.ts.
        }
      },
    },
  });
}
