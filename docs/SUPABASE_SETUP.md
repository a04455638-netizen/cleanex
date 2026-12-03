# CLEANIX Supabase Setup

## 1. Required Environment Variables
Configure `.env.local` (never committed to Git) with:
- `NEXT_PUBLIC_SUPABASE_URL` — Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — Your Supabase public/publishable key (or `NEXT_PUBLIC_SUPABASE_ANON_KEY` as a compatible legacy fallback)

See `.env.example` for placeholder formatting.

## 2. Client Architecture
- **Browser Client** (`src/lib/supabase/client.ts`): Singleton `createBrowserClient` from `@supabase/ssr`.
- **Server Client** (`src/lib/supabase/server.ts`): `createServerClient` using Next.js `cookies()`.
- **Session Refresh** (`src/lib/supabase/session.ts` + `src/proxy.ts`): Next.js 16 `proxy.ts` convention refreshing auth claims and propagating cookies without redirecting public visitors.
- **Error Handling** (`src/lib/supabase/errors.ts`): Safe, categorized `CleanixSupabaseError` without exposing secrets.

## 3. Connection Verification
Run the development-only verification script:
```bash
node scripts/verify-supabase.mjs
```

## 4. Known Limitations (Phase 05)
- No database tables or migrations are applied yet.
- No login/registration pages or protected dashboard routes are implemented yet.
