# CLEANIX Order Management System

## Routes
- `/dashboard/orders` — Orders list (Table & Kanban), search, status filter, stats overview
- `/dashboard/orders/new` — 5-step order creation wizard
- `/dashboard/orders/[id]` — Order details, status timeline, financial summary, print-ready layout
- `/dashboard/orders/[id]/edit` — Authorized order editing (blocked for `delivered` / `cancelled`)

## Status Workflow
`new` -> `confirmed` -> `pickup_scheduled` -> `picked_up` -> `received` -> `cleaning` -> `quality_check` -> `ready` -> `out_for_delivery` -> `delivered` (or `cancelled` with required reason).

Validated server-side via `isValidStatusTransition()` in `src/features/orders/utils/workflow.ts` and `updateOrderStatusAction()` in `src/features/orders/actions/order-actions.ts`.
