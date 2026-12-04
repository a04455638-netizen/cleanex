-- 0011_pricing_engine.sql
-- Additive pricing rules, company pricing settings, and order item pricing snapshots.

CREATE TABLE IF NOT EXISTS public.pricing_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  name text NOT NULL,
  rule_type text NOT NULL CHECK (rule_type IN ('fixed_surcharge', 'percent_surcharge', 'per_unit_surcharge', 'alt_unit_price')),
  value numeric(12, 2) NOT NULL CHECK (value >= 0),
  priority integer NOT NULL DEFAULT 100,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, id)
);

CREATE TABLE IF NOT EXISTS public.company_pricing_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL UNIQUE REFERENCES public.companies(id) ON DELETE CASCADE,
  min_order_amount integer NOT NULL DEFAULT 0 CHECK (min_order_amount >= 0),
  free_delivery_threshold integer CHECK (free_delivery_threshold IS NULL OR free_delivery_threshold >= 0),
  default_pickup_fee integer NOT NULL DEFAULT 0 CHECK (default_pickup_fee >= 0),
  default_delivery_fee integer NOT NULL DEFAULT 0 CHECK (default_delivery_fee >= 0),
  max_discount_percent numeric(5, 2) NOT NULL DEFAULT 50 CHECK (max_discount_percent >= 0 AND max_discount_percent <= 100),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.order_item_pricing_snapshots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL,
  order_item_id uuid NOT NULL,
  snapshot jsonb NOT NULL,
  calculation_version text NOT NULL DEFAULT '1.0.0',
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (company_id, order_item_id) REFERENCES public.order_items(company_id, id) ON DELETE CASCADE
);

CREATE TRIGGER trg_pricing_rules_updated_at BEFORE UPDATE ON public.pricing_rules
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_company_pricing_settings_updated_at BEFORE UPDATE ON public.company_pricing_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.pricing_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_pricing_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_item_pricing_snapshots ENABLE ROW LEVEL SECURITY;

CREATE POLICY pricing_rules_select_member ON public.pricing_rules
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

CREATE POLICY pricing_rules_write_admin ON public.pricing_rules
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY pricing_settings_select_member ON public.company_pricing_settings
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

CREATE POLICY pricing_settings_write_owner ON public.company_pricing_settings
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY pricing_snapshots_select_staff ON public.order_item_pricing_snapshots
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));
