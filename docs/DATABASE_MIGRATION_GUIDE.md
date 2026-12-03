# CLEANIX Database Migration Guide

## Prerequisites
- Supabase CLI (`supabase`) or direct access to Supabase Dashboard SQL Editor
- Configured `.env.local` with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

## Ordered Migration Sequence
Apply the SQL files in `supabase/migrations/` in exact numerical order:
1. `0001_core_types_and_extensions.sql`
2. `0002_companies_and_memberships.sql`
3. `0003_customer_crm.sql`
4. `0004_services_and_pricing.sql`
5. `0005_orders_and_workflow.sql`
6. `0006_employees_and_logistics.sql`
7. `0007_finance.sql`
8. `0008_subscriptions_notifications_audit.sql`
9. `0009_functions_and_triggers.sql`
10. `0010_rls_policies.sql`

## CLI Deployment (When Linked)
```bash
supabase db push
supabase gen types typescript --linked > src/types/database.types.ts
```

## Security Tests
```bash
supabase test db
```
