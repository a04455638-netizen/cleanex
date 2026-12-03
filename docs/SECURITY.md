# CLEANIX Multi-Tenant Security Architecture

## 1. Tenant Isolation
- Every tenant-owned table will include `company_id`.
- PostgreSQL Row Level Security (RLS) will enforce `company_id` isolation based on verified `company_memberships`.

## 2. Authentication & Session Strategy
- Cookie-based SSR sessions via `@supabase/ssr` and Next.js 16 `src/proxy.ts`.
- Verified auth claims (`supabase.auth.getClaims()`) are used on the server.
- Client-provided roles or editable user metadata are **never** trusted for authorization.

## 3. Planned User Roles
- Platform super administrator
- Company owner
- Manager
- Operator
- Cleaning employee
- Courier
- Customer

## 4. Secret & Key Hygiene
- Only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or `NEXT_PUBLIC_SUPABASE_ANON_KEY`) are exposed to the browser.
- Service role keys are never exposed to browser code or used to bypass tenant security.
- `.env.local` is excluded from Git.
