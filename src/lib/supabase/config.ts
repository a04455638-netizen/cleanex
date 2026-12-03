import { z } from "zod";
import { SupabaseConfigError } from "./errors";

const supabaseEnvSchema = z.object({
  url: z
    .string()
    .trim()
    .url("NEXT_PUBLIC_SUPABASE_URL must be a valid URL"),
  key: z
    .string()
    .trim()
    .min(20, "Supabase public key appears invalid or too short"),
});

export interface SupabasePublicConfig {
  url: string;
  key: string;
  keySource: "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY" | "NEXT_PUBLIC_SUPABASE_ANON_KEY";
}

/**
 * Validates and returns the public Supabase configuration.
 * Supports `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (preferred) and
 * `NEXT_PUBLIC_SUPABASE_ANON_KEY` (compatible legacy fallback).
 * Never reads or exposes privileged service role keys.
 */
export function getSupabasePublicConfig(): SupabasePublicConfig {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url) {
    throw new SupabaseConfigError(
      "Missing NEXT_PUBLIC_SUPABASE_URL environment variable."
    );
  }

  const key = publishableKey || anonKey;
  if (!key) {
    throw new SupabaseConfigError(
      "Missing NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (or NEXT_PUBLIC_SUPABASE_ANON_KEY) environment variable."
    );
  }

  const parsed = supabaseEnvSchema.safeParse({ url, key });
  if (!parsed.success) {
    throw new SupabaseConfigError(
      parsed.error.issues[0]?.message ?? "Invalid Supabase configuration."
    );
  }

  return {
    url: parsed.data.url,
    key: parsed.data.key,
    keySource: publishableKey
      ? "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"
      : "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  };
}

/**
 * Non-throwing check for whether public Supabase env vars are present and valid.
 */
export function isSupabaseConfigured(): boolean {
  try {
    getSupabasePublicConfig();
    return true;
  } catch {
    return false;
  }
}
