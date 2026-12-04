# CLEANIX Customer Security

- Customers cannot auto-claim existing CRM records by phone/email alone.
- `customer_portal_addresses`, `customer_reviews`, `order_cancellation_requests`, and `customer_support_requests` enforce `auth.uid()` ownership via RLS (`supabase/migrations/0012_customer_portal.sql`).
- Internal company notes, expenses, and employee salaries are never exposed to customer routes.
