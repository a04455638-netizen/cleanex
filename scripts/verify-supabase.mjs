import fs from "node:fs";
import path from "node:path";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) {
    return false;
  }
  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
  return true;
}

async function main() {
  console.log("=== CLEANIX Supabase Connection Verification (Dev-Only) ===");
  const hasEnvLocal = loadEnvLocal();
  console.log(`.env.local present: ${hasEnvLocal ? "YES" : "NO"}`);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const pubKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const key = pubKey || anonKey;

  if (!url || !key) {
    console.error("Status: INVALID_CONFIGURATION");
    console.error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY / NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
    process.exit(1);
  }

  try {
    new URL(url);
  } catch {
    console.error("Status: INVALID_CONFIGURATION");
    console.error("NEXT_PUBLIC_SUPABASE_URL is not a valid URL.");
    process.exit(1);
  }

  console.log(
    `Key source: ${pubKey ? "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY" : "NEXT_PUBLIC_SUPABASE_ANON_KEY"}`
  );

  try {
    const endpoint = `${url.replace(/\/$/, "")}/auth/v1/settings`;
    const res = await fetch(endpoint, {
      method: "GET",
      headers: {
        apikey: key,
      },
    });

    if (res.status === 401 || res.status === 403) {
      console.error(`Status: INVALID_CREDENTIALS (HTTP ${res.status})`);
      process.exit(1);
    }

    if (!res.ok) {
      console.error(`Status: API_ERROR (HTTP ${res.status})`);
      process.exit(1);
    }

    console.log("Status: CONNECTED");
    console.log("Supabase project is reachable and public API key was accepted.");
    console.log("Note: Database schema/migrations are not applied yet in Phase 05.");
  } catch {
    console.error("Status: NETWORK_ERROR");
    console.error("Unable to reach the configured Supabase URL.");
    process.exit(1);
  }
}

main();
