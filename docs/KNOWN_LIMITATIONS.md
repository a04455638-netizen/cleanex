# CLEANIX Known Limitations

1. **Supabase Environment**: `.env.local` is not present in the local workspace, so live Auth, DB queries, and RLS runtime tests require configuring `.env.local` and applying `supabase/migrations/0001`–`0014`.
2. **Excluded Scope**: Telegram bot integration, SMS OTP, live payment gateways (Click/Payme APIs), and hosting deployment are intentionally excluded.
