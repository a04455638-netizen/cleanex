# CLEANIX Demo Data Architecture

- **Fixtures**: `src/features/demo/data/fixtures.ts` (`CLEANIX Demo Company`, 150 orders, 85 customers, 6+ employees, payments, expenses, Tashkent OpenStreetMap deliveries).
- **State Isolation**: `src/features/demo/context/demo-store.tsx` keeps all mutations strictly in React client state. Zero Supabase writes or production reads occur in `/demo`.
