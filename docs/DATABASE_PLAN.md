# CLEANIX Database Plan (Future Phases)

All tables below are planned for future phases and are **not** created in Phase 05.

## Planned Entities
1. `companies` — Independent cleaning company tenants
2. `profiles` — User profile data linked to `auth.users`
3. `company_memberships` — Maps users to companies and roles
4. `customers` — Tenant-scoped customer directory
5. `services` — Cleaning service catalog per company
6. `service_prices` — Unit pricing (`m²`, `kg`, `piece`) per service
7. `orders` — Customer orders with status and totals
8. `order_items` — Line items within an order
9. `order_status_history` — Audit trail of order status transitions
10. `employees` — Cleaning staff and operators per company
11. `deliveries` — Courier pickup and delivery assignments
12. `payments` — Payment records per order
13. `expenses` — Operational expenses per company
14. `notifications` — In-app and Telegram notification logs
15. `subscriptions` — SaaS plan and billing status per company
16. `audit_logs` — Security and sensitive-action audit trail
