# Changelog

## Phase 02 — Premium Brand Identity, Design System, and Landing Style Direction
- Created original geometric CLEANIX brand mark and wordmark (`src/components/brand/cleanix-logo.tsx`, `src/app/icon.svg`).
- Established centralized CSS variables and Tailwind v4 semantic tokens in `src/app/globals.css`.
- Configured `Plus Jakarta Sans` and `JetBrains Mono` with Latin and Cyrillic support in `src/app/layout.tsx`.
- Created restrained Motion presets with `prefers-reduced-motion` support (`src/lib/motion.ts`).
- Built reusable core UI components in `src/components/ui/`: `Button`, `Input`, `PhoneInput`, `Select`, `Checkbox`, `Switch`, `Badge`, `StatusBadge`, `Card`, `ServiceCard`, `StatsCard`, `TrustCard`, `FeatureCard`, `Dialog`, `Dropdown`, `Tabs`, `Tooltip`, `Toast`, `EmptyState`, `LoadingState`, `Skeleton`, and `Table`.
- Added `/design-system` showcase route (`src/app/design-system/page.tsx`) for visual and responsive review.
- Updated `docs/DESIGN_SYSTEM.md`.

## Phase 03 — Landing Page Structure, Header, and Hero Section
- Implemented two-level responsive `Header` (`src/components/layout/header.tsx`) with CLEANIX logo, tagline, UZ/RU language switcher, "Demo olish" & "Kirish" CTAs, main navigation with "Tez kunda" badges for upcoming sections, and mobile drawer.
- Built `HeroSection` (`src/components/landing/hero-section.tsx`) with two-column composition: headline, CTAs ("Bepul boshlash", "Demoni ko‘rish"), three benefit indicators, and a soft organic mint-turquoise dashboard + floating courier status mockup clearly labeled as demo data.
- Built `QuickBenefits` strip (`src/components/landing/quick-benefits.tsx`) with four core value propositions.
- Assembled `src/app/page.tsx` with semantic anchor containers (`#home`, `#features`, `#industries`, `#how-it-works`, `#benefits`, `#pricing`, `#faq`, `#contact`) and functional Demo request modal.

## Phase 04 — Complete Premium Landing Page
- Implemented `IndustriesSection` (`#industries`) with 6 specialized cleaning industry cards (`src/components/landing/industries-section.tsx`).
- Implemented `FeaturesSection` (`#features`) with asymmetric bento layout and demo UI previews (`src/components/landing/features-section.tsx`).
- Implemented `HowItWorksSection` (`#how-it-works`) with connected 4-step process (`src/components/landing/how-it-works-section.tsx`).
- Implemented `BenefitsSection` (`#benefits`) with two-column visual composition (`src/components/landing/benefits-section.tsx`).
- Implemented `PricingSection` (`#pricing`), `FaqSection` (`#faq`), and `ContactCtaAndFooter` (`#contact`) (`src/components/landing/pricing-faq-contact.tsx`).
- Assembled full landing page in `src/app/page.tsx` while preserving Header, HeroSection, and QuickBenefits.

## Phase 05 — Supabase Integration and Backend Foundation
- Installed `@supabase/supabase-js`, `@supabase/ssr`, and `zod`.
- Created Supabase foundation in `src/lib/supabase/`: `config.ts`, `errors.ts`, `client.ts`, `server.ts`, and `session.ts`.
- Configured Next.js 16 `src/proxy.ts` for SSR session refresh and cookie propagation without redirecting public visitors.
- Added `.env.example` and development-only verification script `scripts/verify-supabase.mjs`.
- Prepared `supabase/migrations/` and `supabase/tests/` directories.
- Created `docs/SUPABASE_SETUP.md`, `docs/DATABASE_PLAN.md`, and `docs/SECURITY.md`.

## Phase 06 — Database Schema, SQL Migrations, Row Level Security, and Data Integrity
- Created 10 ordered SQL migrations (`supabase/migrations/0001_*.sql` through `0010_rls_policies.sql`) covering multi-tenant companies, RBAC, Customer CRM, services/pricing, orders/workflow, employees/deliveries, finance, subscriptions/notifications, atomic order numbering, and deny-by-default RLS.
- Created pgTAP RLS security test suite (`supabase/tests/01_rls_security.sql`).
- Created `docs/DATABASE_SCHEMA.md`, `docs/RLS_PERMISSION_MATRIX.md`, and `docs/DATABASE_MIGRATION_GUIDE.md`.
- Remote migration execution and `src/types/database.types.ts` generation remain pending until Supabase CLI and `.env.local` are configured.

## Phase 07 — Real Authentication, Registration, and Company Onboarding
- Added UZ/RU auth localization dictionary (`src/i18n/auth.ts`) and server-side session guard (`src/lib/auth/session-guard.ts`).
- Implemented split-screen auth pages: `/login`, `/register`, `/verify-email`, `/forgot-password`, `/reset-password`, and `/auth/callback`.
- Implemented 3-step company onboarding wizard (`/onboarding`), multi-company selector (`/select-company`), and minimal protected temporary `/dashboard`.
- Connected Header `"Kirish"` -> `/login` and Hero `"Bepul boshlash"` -> `/register` without altering visual design.
- Created `docs/AUTHENTICATION.md` and `docs/ONBOARDING.md`.

## Phase 08 — Professional Authenticated Admin Dashboard
- Installed `recharts`, `@tanstack/react-table`, and `date-fns`.
- Built `DashboardShell` (`src/components/dashboard/dashboard-shell.tsx`) with collapsible sidebar, mobile drawer, role-based navigation, and UZ/RU switcher.
- Built dashboard data layer (`src/features/dashboard/queries/get-dashboard-data.ts`) and components (`KpiGrid`, `RevenueChart`, `RecentOrdersTable`, `OnboardingChecklistCard`).
- Implemented `/dashboard` and `/dashboard/[module]` covering all 12 upcoming module routes.
- Created `docs/DASHBOARD.md`.

## Phase 09 — Real Order Management System
- Implemented `/dashboard/orders`, `/dashboard/orders/new`, `/dashboard/orders/[id]`, and `/dashboard/orders/[id]/edit`.
- Added order types, status workflow state machine (`src/features/orders/utils/workflow.ts`), and UZ/RU order localization (`src/i18n/orders.ts`).
- Implemented server-side company-scoped queries (`src/features/orders/queries/get-orders.ts`) and status transition Server Action (`src/features/orders/actions/order-actions.ts`).
- Connected `/dashboard` `+ Yangi buyurtma` CTA to `/dashboard/orders/new`.
- Created `docs/ORDER_MANAGEMENT.md`.

## Phase 10 — Advanced Pricing Engine, Service Management, and Smart Price Calculator
- Added additive migration `supabase/migrations/0011_pricing_engine.sql` (`pricing_rules`, `company_pricing_settings`, `order_item_pricing_snapshots`).
- Implemented deterministic integer-UZS pricing engine (`src/features/pricing/utils/engine.ts`) and unit tests (`src/features/pricing/tests/engine.test.mjs`).
- Implemented `/dashboard/services`, `/dashboard/services/new`, `/dashboard/services/[id]/edit`, `/dashboard/services/categories`, and `/dashboard/services/calculator` with SVG measurement preview.
- Created `docs/PRICING_ENGINE.md`, `docs/SERVICE_MANAGEMENT.md`, and `docs/PRICING_FORMULAS.md`.

## Bug Fix — Navigation and Routing
- Fixed mobile header `"Kirish"` button in `src/components/layout/header.tsx` to navigate to `/login` via `next/link` instead of opening the demo modal.
- Updated `DashboardShell` (`src/components/dashboard/dashboard-shell.tsx`) active navigation state matching to support nested routes (`/dashboard/orders/new`, `/dashboard/services/calculator`, etc.).
- Verified all public, auth, and dashboard routes in the browser with 0 console errors.

## Phase 12 — Customer Portal, Online Booking, and Order Tracking
- Added additive migration `supabase/migrations/0012_customer_portal.sql` (`public_booking_enabled`, `is_public`, `orders.source`, `customer_portal_addresses`, `order_cancellation_requests`, `customer_reviews`, `customer_support_requests` with RLS).
- Built `PortalShell` (`src/components/portal/portal-shell.tsx`) with mobile bottom navigation (`Bosh sahifa`, `Buyurtmalar`, `Yangi buyurtma`, `Xabarnomalar`, `Profil`).
- Implemented `/book/[companySlug]`, `/portal/login`, `/portal/register`, `/portal`, `/portal/orders`, `/portal/orders/[id]`, `/portal/orders/new`, `/portal/book/[companySlug]`, `/portal/addresses`, `/portal/profile`, `/portal/notifications`, and `/portal/support`.
- Created `docs/CUSTOMER_PORTAL.md`, `docs/ONLINE_BOOKING.md`, and `docs/CUSTOMER_SECURITY.md`.

## Phase 13 — Employee Management, Role-Based Permissions, Task Management, and Work Scheduling
- Added additive migration `supabase/migrations/0013_workforce_management.sql` (`employee_invitations`, `employee_tasks`, `employee_shifts`, `employee_leave_requests` with RLS).
- Implemented `/dashboard/employees`, `/dashboard/employees/new`, `/dashboard/employees/[id]`, `/dashboard/employees/[id]/edit`, `/dashboard/employees/tasks`, `/dashboard/employees/schedule`, and `/dashboard/employees/permissions`.
- Implemented mobile-first `/workspace` (`/workspace`, `/workspace/tasks`, `/workspace/schedule`, `/workspace/profile`, `/workspace/notifications`).
- Updated roadmap (Telegram bot integration and hosting deployment excluded; internal in-app notifications only): Phase 14 Courier & Map, Phase 15 Finance & Analytics, Phase 16 Pricing Plans & Subscriptions, Phase 17 PWA & Mobile, Phase 18 Final Security & Optimization.
- Created `docs/EMPLOYEE_MANAGEMENT.md`, `docs/EMPLOYEE_INVITATIONS.md`, `docs/TASK_MANAGEMENT.md`, and `docs/WORK_SCHEDULING.md`.

## Logistics Map Update (Leaflet + OpenStreetMap)
- Installed `leaflet`, `react-leaflet`, and `@types/leaflet`.
- Built SSR-safe `LogisticsMap` (`src/features/deliveries/components/logistics-map.tsx`) and `LeafletMap` (`src/features/deliveries/components/leaflet-map.tsx`) centered on Tashkent with OpenStreetMap attribution and configurable `NEXT_PUBLIC_MAP_TILE_URL`.
- Integrated interactive map, manual coordinate selection, optional browser GPS, and external OpenStreetMap links into `/dashboard/deliveries`.
- Created `docs/LOGISTICS_MAP.md`.

## Phase 15 — Financial Management, Payments, Expenses, and Business Analytics
- Added additive migration `supabase/migrations/0014_finance_analytics.sql` (`payment_reversals`, `expense_corrections`, `orders.payment_due_at` with RLS).
- Built integer-UZS financial calculation engine (`src/features/finance/utils/calculations.ts`) and unit tests (`src/features/finance/tests/calculations.test.mjs`).
- Implemented `/dashboard/finance`, `/dashboard/finance/payments`, `/dashboard/finance/payments/new`, `/dashboard/finance/debts`, `/dashboard/expenses`, `/dashboard/expenses/new`, `/dashboard/expenses/categories`, `/dashboard/analytics`, and `/dashboard/analytics/reports`.
- Created `docs/FINANCIAL_MANAGEMENT.md`, `docs/FINANCIAL_CALCULATIONS.md`, `docs/BUSINESS_ANALYTICS.md`, and `docs/FINANCIAL_REPORTS.md`.

## Phase 16 — Complete Mobile Responsiveness and Investor MVP Visual Polish
- Added global `overflow-x-hidden` on `body` (`src/app/layout.tsx`) and `pb-[env(safe-area-inset-bottom)]` on mobile bottom navigation (`PortalShell`, `WorkspaceShell`).
- Fixed mobile bento table horizontal overflow (`min-w-0`) in `src/components/landing/features-section.tsx`.
- Fixed SSR/client UZS formatting hydration mismatch in `src/features/dashboard/utils/format.ts`.
- Verified `/`, `/dashboard/services/calculator`, `/dashboard/deliveries`, and `/portal` in the browser at `390x844` and `1280x800`.
- Created `docs/RESPONSIVE_DESIGN.md`.

## Phase 17 — Final System Audit, Bug Fixes, Security, Performance, and Investor MVP Readiness
- Removed Telegram-bot promises from `src/components/landing/features-section.tsx` and `src/components/landing/pricing-faq-contact.tsx`, replacing with internal in-app notifications.
- Verified all unit tests (`engine.test.mjs`, `calculations.test.mjs`), `pnpm lint`, `tsc --noEmit`, and `pnpm build` (59 routes).
- Created `docs/FINAL_AUDIT.md`, `docs/QA_TEST_REPORT.md`, and `docs/KNOWN_LIMITATIONS.md`.

## Phase 18 — Final Investor Demonstration Mode
- Created isolated demo fixtures (`src/features/demo/data/fixtures.ts`) and browser-local `DemoProvider` (`src/features/demo/context/demo-store.tsx`).
- Built `DemoShell` (`src/components/demo/demo-shell.tsx`) with persistent `"DEMO REJIMI — Namunaviy ma’lumotlar"` banner, reset confirmation, and optional 6-step Guided Tour.
- Connected Hero `"Demoni ko‘rish"` button to `/demo`.
- Implemented `/demo`, `/demo/orders`, `/demo/orders/new`, `/demo/orders/[id]`, `/demo/calculator`, `/demo/customers`, `/demo/customers/[id]`, `/demo/services`, `/demo/employees`, `/demo/deliveries`, `/demo/finance`, `/demo/analytics`, and `/demo/settings`.
- Created `docs/INVESTOR_DEMO.md`, `docs/DEMO_DATA_ARCHITECTURE.md`, `docs/INVESTOR_PRESENTATION_GUIDE.md`, and `docs/FINAL_PROJECT_STATUS.md`.

## Final Bug Fix — Real Mode & Demo Mode Separation
- Verified `.env.local` Supabase connection (`node scripts/verify-supabase.mjs` -> `Status: CONNECTED`).
- Implemented `createOrderAction` (`src/features/orders/actions/order-actions.ts`) and wired `NewOrderWizard` (`src/features/orders/components/new-order-wizard.tsx`) to persist real orders to Supabase and redirect to `/dashboard/orders/[id]`.
- Added `sessionStorage` persistence (`cleanix_demo_state_v1`) to `DemoProvider` (`src/features/demo/context/demo-store.tsx`) so `/demo` orders, payments, and expenses persist across navigation and browser refresh, and `resetDemo()` clears `sessionStorage`.
