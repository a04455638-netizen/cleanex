# CLEANIX QA Test Report

- `pnpm lint`: PASS (0 errors)
- `pnpm exec tsc --noEmit`: PASS (0 errors)
- `pnpm build`: PASS (59 routes compiled & prerendered)
- `node src/features/pricing/tests/engine.test.mjs`: PASS
- `node src/features/finance/tests/calculations.test.mjs`: PASS
- `node scripts/verify-supabase.mjs`: BLOCKED (`INVALID_CONFIGURATION` — `.env.local` not present)
