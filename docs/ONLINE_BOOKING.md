# CLEANIX Online Booking

- Public company page: `/book/[companySlug]`
- Only companies with `public_booking_enabled = true` and `status = 'active'` are visible.
- Authoritative pricing is calculated server-side using `src/features/pricing/utils/engine.ts`.
- Online orders are tagged with `source = 'online_booking'`.
