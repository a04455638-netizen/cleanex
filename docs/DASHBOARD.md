# CLEANIX Admin Dashboard

## Architecture
- **Shell**: `src/components/dashboard/dashboard-shell.tsx` (collapsible desktop sidebar, mobile drawer, role-based navigation visibility, UZ/RU switcher).
- **Overview**: `src/app/dashboard/page.tsx` with `KpiGrid`, `RevenueChart` (Recharts), `RecentOrdersTable` (TanStack Table), and `OnboardingChecklistCard`.
- **Future Modules**: `src/app/dashboard/[module]/page.tsx` handles `/dashboard/orders`, `customers`, `services`, `employees`, `deliveries`, `finance`, `expenses`, `analytics`, `notifications`, `settings`, `subscription`, and `help`.
- **Data Layer**: `src/features/dashboard/queries/get-dashboard-data.ts` queries Supabase scoped to `company_id` and enforces `canViewFinance` for `company_owner` and `manager`.
