"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabasePublicConfig } from "./config";

let browserClient: SupabaseClient | null = null;

/**
 * Returns a singleton Supabase browser client for Client Components.
 * Uses only public URL and publishable/anon key.
 */
export function createSupabaseBrowserClient(): SupabaseClient {
  if (browserClient) {
    return browserClient;
  }

  const { url, key } = getSupabasePublicConfig();
  browserClient = createBrowserClient(url, key);
  return browserClient;
}
