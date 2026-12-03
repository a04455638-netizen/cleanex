-- supabase/tests/01_rls_security.sql
-- pgTAP Multi-Tenant RLS & Security Test Suite (Rollback-safe)

BEGIN;
SELECT plan(8);

-- 1. Verify RLS is enabled on critical multi-tenant tables
SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE relname = 'orders' AND relnamespace = 'public'::regnamespace),
  'RLS enabled on public.orders'
);
SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE relname = 'customers' AND relnamespace = 'public'::regnamespace),
  'RLS enabled on public.customers'
);
SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE relname = 'payments' AND relnamespace = 'public'::regnamespace),
  'RLS enabled on public.payments'
);
SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE relname = 'audit_logs' AND relnamespace = 'public'::regnamespace),
  'RLS enabled on public.audit_logs'
);

-- 2. Verify anonymous role cannot read private tables
SET LOCAL ROLE anon;
SELECT is((SELECT count(*)::int FROM public.companies), 0, 'Anon cannot read companies');
SELECT is((SELECT count(*)::int FROM public.orders), 0, 'Anon cannot read orders');
SELECT is((SELECT count(*)::int FROM public.customers), 0, 'Anon cannot read customers');
SELECT is((SELECT count(*)::int FROM public.payments), 0, 'Anon cannot read payments');

RESET ROLE;
SELECT * FROM finish();
ROLLBACK;
