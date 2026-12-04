-- 0014_finance_analytics.sql
-- Additive schema for payment reversals, expense corrections, and payment due dates.

ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS payment_due_at timestamptz;

CREATE TABLE IF NOT EXISTS public.payment_reversals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  payment_id uuid NOT NULL,
  amount integer NOT NULL CHECK (amount > 0),
  reason text NOT NULL,
  reversed_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (payment_id),
  FOREIGN KEY (company_id, payment_id) REFERENCES public.payments(company_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.expense_corrections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  expense_id uuid NOT NULL,
  amount integer NOT NULL CHECK (amount > 0),
  reason text NOT NULL,
  corrected_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (expense_id),
  FOREIGN KEY (company_id, expense_id) REFERENCES public.expenses(company_id, id) ON DELETE RESTRICT
);

ALTER TABLE public.payment_reversals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expense_corrections ENABLE ROW LEVEL SECURITY;

CREATE POLICY payment_reversals_select_finance ON public.payment_reversals
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY payment_reversals_insert_finance ON public.payment_reversals
  FOR INSERT TO authenticated
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY expense_corrections_select_finance ON public.expense_corrections
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY expense_corrections_insert_finance ON public.expense_corrections
  FOR INSERT TO authenticated
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));
