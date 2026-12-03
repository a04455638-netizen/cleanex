export type SupabaseErrorCategory =
  | "CONFIG_ERROR"
  | "INVALID_CREDENTIALS"
  | "NETWORK_ERROR"
  | "API_ERROR"
  | "AUTH_ERROR"
  | "MISSING_SCHEMA"
  | "PERMISSION_ERROR"
  | "UNKNOWN_ERROR";

export class CleanixSupabaseError extends Error {
  readonly category: SupabaseErrorCategory;
  readonly status?: number;

  constructor(
    message: string,
    category: SupabaseErrorCategory,
    status?: number
  ) {
    super(message);
    this.name = "CleanixSupabaseError";
    this.category = category;
    this.status = status;
  }
}

export class SupabaseConfigError extends CleanixSupabaseError {
  constructor(message: string) {
    super(message, "CONFIG_ERROR");
    this.name = "SupabaseConfigError";
  }
}

/**
 * Maps unknown errors into safe, non-sensitive CleanixSupabaseError instances.
 * Never leaks secrets, tokens, or raw internal stack details.
 */
export function normalizeSupabaseError(err: unknown): CleanixSupabaseError {
  if (err instanceof CleanixSupabaseError) {
    return err;
  }

  if (err instanceof Error) {
    const msg = err.message.toLowerCase();
    if (msg.includes("fetch failed") || msg.includes("enotfound") || msg.includes("network")) {
      return new CleanixSupabaseError(
        "Unable to reach Supabase project. Check network connectivity and project URL.",
        "NETWORK_ERROR"
      );
    }
    if (msg.includes("invalid api key") || msg.includes("jwt")) {
      return new CleanixSupabaseError(
        "Supabase rejected the provided public API key.",
        "INVALID_CREDENTIALS",
        401
      );
    }
    return new CleanixSupabaseError(
      "A Supabase operation failed.",
      "API_ERROR"
    );
  }

  return new CleanixSupabaseError(
    "An unexpected Supabase error occurred.",
    "UNKNOWN_ERROR"
  );
}
