# CLEANIX Financial Calculations

- **Received Payments**: Confirmed `paid` payments minus `payment_reversals`.
- **Recorded Expenses**: `expenses` minus `expense_corrections`.
- **Net Cash Flow**: `Received Payments - Recorded Expenses` (not formal accounting profit).
- **Outstanding Balance**: `max(0, Order Total - Confirmed Payments)`.
- **Average Order Value**: `Total Eligible Order Value / Eligible Order Count` (0 when count is 0).
- All calculations use integer UZS amounts in `src/features/finance/utils/calculations.ts`.
