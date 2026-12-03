# CLEANIX Database Schema

## Core Architecture
- **Primary Keys**: UUID (`gen_random_uuid()`)
- **Timestamps**: `timestamptz` (stored in UTC, presented in `Asia/Tashkent`)
- **Currency**: Integer UZS (never floating-point)
- **Cross-Tenant Integrity**: Composite foreign keys `(company_id, <entity_id>)` prevent cross-company associations.

## Table Groups
1. **Tenants & Auth**: `profiles`, `platform_admins`, `companies`, `company_memberships`, `company_settings`, `branches`
2. **Customer CRM**: `customers`, `customer_addresses`, `customer_notes`
3. **Services & Pricing**: `service_categories`, `services`, `service_prices`
4. **Orders & Workflow**: `company_order_counters`, `orders`, `order_items`, `order_status_history`
5. **Employees & Logistics**: `employees`, `employee_assignments`, `deliveries`
6. **Finance**: `payments`, `expense_categories`, `expenses`
7. **Platform & Audit**: `subscription_plans`, `subscriptions`, `notifications`, `audit_logs`
